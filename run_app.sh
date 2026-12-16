#!/usr/bin/env bash
#
# run_app.sh - start and test the Animephiliac Next.js app.
#
#   ./run_app.sh              start the dev server (hot reload) on port 3000
#   ./run_app.sh test         lint + type-check + build, then start the production server
#   ./run_app.sh build        lint + type-check + build only
#   ./run_app.sh 4000         start the dev server on port 4000
#
# Run "./run_app.sh help" for all commands and options.
#
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="$SCRIPT_DIR/animephiliac"
NEXT_BIN="$APP_DIR/node_modules/next/dist/bin/next"
DEFAULT_PORT="${PORT:-3000}"
URL_PATH_ARTICLE="/articles/the-riemann-hypothesis"

COMMAND=""
PORT_ARG=""
OPEN_BROWSER="${OPEN_BROWSER:-auto}"
SERVER_PID=""
SERVER_WIN_PID=""
SERVER_PORT=""

usage() {
  cat <<'EOF'
Animephiliac - run and test the app

Usage:
  ./run_app.sh [command] [port] [options]

Commands:
  dev            Start the Next.js dev server with hot reload (default)
  start          Start the production server (builds first if no build exists)
  test           Lint, type-check and build, then start the production server
  build          Lint, type-check and build only (alias: check)
  help           Show this help

Options:
  -p, --port N   Port to try first (default: 3000, or the PORT env var).
                 If that port is busy, the next free port is used.
  --no-open      Do not open the browser automatically
  -h, --help     Show this help

Environment:
  PORT=4000 ./run_app.sh             Start on another port
  OPEN_BROWSER=0 ./run_app.sh        Never open a browser
  OPEN_BROWSER=1 ./run_app.sh        Always open a browser (default: only in a terminal)

Examples:
  ./run_app.sh
  ./run_app.sh dev 4000
  ./run_app.sh test
  ./run_app.sh build
EOF
}

while [ "$#" -gt 0 ]; do
  case "$1" in
    dev|start|test|build|check)
      COMMAND="$1"
      shift
      ;;
    help|-h|--help)
      COMMAND="help"
      shift
      ;;
    -p|--port)
      if [ "$#" -lt 2 ]; then
        echo "Error: $1 requires a port number." >&2
        usage
        exit 2
      fi
      PORT_ARG="$2"
      shift 2
      ;;
    --port=*)
      PORT_ARG="${1#*=}"
      shift
      ;;
    --no-open)
      OPEN_BROWSER="0"
      shift
      ;;
    [0-9]*)
      PORT_ARG="$1"
      shift
      ;;
    *)
      echo "Error: unknown option '$1'." >&2
      echo
      usage
      exit 2
      ;;
  esac
done

if [ -z "$COMMAND" ]; then
  COMMAND="dev"
fi
if [ "$COMMAND" = "check" ]; then
  COMMAND="build"
fi

if [ "$COMMAND" = "help" ]; then
  usage
  exit 0
fi

if [ -n "$PORT_ARG" ]; then
  PORT_VALUE="$PORT_ARG"
else
  PORT_VALUE="$DEFAULT_PORT"
fi

if [ "$COMMAND" != "build" ]; then
  case "$PORT_VALUE" in
    ""|*[!0-9]*)
      echo "Error: port must be a whole number from 1 to 65535 (got '$PORT_VALUE')." >&2
      exit 2
      ;;
  esac
  if [ "$PORT_VALUE" -lt 1 ] || [ "$PORT_VALUE" -gt 65535 ]; then
    echo "Error: port must be between 1 and 65535 (got '$PORT_VALUE')." >&2
    exit 2
  fi
fi

check_requirements() {
  if ! command -v node >/dev/null 2>&1; then
    echo "Error: Node.js 20.9+ is required but 'node' was not found in PATH." >&2
    exit 1
  fi
  if ! command -v npm >/dev/null 2>&1; then
    echo "Error: 'npm' was not found in PATH. Install Node.js 20.9 or newer." >&2
    exit 1
  fi
  local node_version node_major
  node_version="$(node -p 'process.versions.node')"
  node_major="${node_version%%.*}"
  if [ "$node_major" -lt 20 ]; then
    echo "Error: Node.js 20.9+ is required (found v$node_version)." >&2
    exit 1
  fi
  if [ ! -d "$APP_DIR" ]; then
    echo "Error: app folder not found at $APP_DIR" >&2
    exit 1
  fi
}

ensure_dependencies() {
  if [ -d "$APP_DIR/node_modules" ] && [ -f "$NEXT_BIN" ]; then
    return 0
  fi
  echo "==> Installing dependencies (first run only)..."
  (
    cd "$APP_DIR"
    if [ -f package-lock.json ]; then
      npm ci
    else
      npm install
    fi
  )
}

pick_free_port() {
  local requested="$1" chosen
  chosen="$(
    node -e '
      const net = require("net");
      const start = Number(process.argv[1]);
      const limit = Math.min(65535, start + 40);
      let port = start;

      // Is something already accepting connections on this port?
      function reaches(host, p) {
        return new Promise((resolve) => {
          const sock = net.connect({ host, port: p });
          const finish = (inUse) => {
            sock.destroy();
            resolve(inUse);
          };
          sock.setTimeout(350, () => finish(false));
          sock.once("connect", () => finish(true));
          sock.once("error", () => finish(false));
        });
      }

      // Can we bind this address? (IPv6 may be unavailable on some machines.)
      function canBind(host, p) {
        return new Promise((resolve) => {
          const server = net.createServer();
          server.unref();
          server.once("error", (err) => resolve(!["EADDRINUSE", "EACCES"].includes(err.code)));
          server.listen({ port: p, host, exclusive: true, ipv6Only: host.includes(":") }, () => {
            server.close(() => resolve(true));
          });
        });
      }

      async function isFree(p) {
        if (await reaches("127.0.0.1", p)) return false;
        if (await reaches("::1", p)) return false;
        if (!(await canBind("0.0.0.0", p))) return false;
        return canBind("::", p);
      }

      (async () => {
        while (port <= limit) {
          if (await isFree(port)) {
            process.stdout.write(String(port));
            return;
          }
          port += 1;
        }
        process.exit(1);
      })();
    ' "$requested"
  )" || {
    echo "Error: could not find a free port near $requested. Try ./run_app.sh dev 4000" >&2
    exit 1
  }
  if [ "$chosen" != "$requested" ]; then
    echo "Port $requested is busy - using $chosen instead." >&2
  fi
  printf '%s' "$chosen"
}

run_checks() {
  echo "==> Linting"
  ( cd "$APP_DIR" && npm run lint )
  echo "==> Type-checking"
  ( cd "$APP_DIR" && npm run typecheck )
  echo "==> Building for production"
  ( cd "$APP_DIR" && npm run build )
}

should_open_browser() {
  case "$OPEN_BROWSER" in
    0|no|false) return 1 ;;
    1|yes|true) return 0 ;;
    *) [ -t 1 ] ;;
  esac
}

open_browser() {
  local url="$1"
  case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*)
      if command -v cmd.exe >/dev/null 2>&1; then
        cmd.exe //c start "" "$url" >/dev/null 2>&1 || true
      fi
      ;;
    Darwin)
      open "$url" >/dev/null 2>&1 || true
      ;;
    *)
      if command -v xdg-open >/dev/null 2>&1; then
        xdg-open "$url" >/dev/null 2>&1 || true
      elif command -v wslview >/dev/null 2>&1; then
        wslview "$url" >/dev/null 2>&1 || true
      fi
      ;;
  esac
}

is_msys() {
  case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*) return 0 ;;
    *) return 1 ;;
  esac
}

# Windows PID of the process listening on a local port (used on Git Bash/MSYS,
# where bash PIDs differ from native Windows PIDs).
listener_pid_for_port() {
  local port="$1"
  netstat -ano 2>/dev/null |
    awk -v suffix=":$port" '$1 ~ /^TCP/ && $2 ~ suffix"$" && $4 == "LISTENING" { print $5; exit }'
}

cleanup() {
  if [ -n "${SERVER_PID:-}" ]; then
    # On Git Bash/MSYS, killing the bash job can leave the native node.exe child
    # running; terminate the whole Windows process tree by its real PID.
    if is_msys && command -v taskkill >/dev/null 2>&1; then
      local win_pid="${SERVER_WIN_PID:-}"
      if [ -z "$win_pid" ] && [ -n "${SERVER_PORT:-}" ]; then
        win_pid="$(listener_pid_for_port "$SERVER_PORT" || true)"
      fi
      if [ -n "$win_pid" ]; then
        taskkill //F //T //PID "$win_pid" >/dev/null 2>&1 || true
      fi
    fi
    if kill -0 "$SERVER_PID" 2>/dev/null; then
      kill "$SERVER_PID" 2>/dev/null || true
      wait "$SERVER_PID" 2>/dev/null || true
    fi
  fi
}

trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

# One-shot HTTP probe: exits 0 when the URL answers with a status below 500.
PROBE_ONCE_JS='
const http = require("http");
const req = http.get(process.argv[1], (res) => {
  res.resume();
  process.exit(res.statusCode && res.statusCode < 500 ? 0 : 1);
});
req.on("error", () => process.exit(1));
req.setTimeout(8000, () => req.destroy(new Error("timeout")));
'

# Wait until the server answers or dies. Uses the shell's own PID checks because
# bash PIDs and native Windows node PIDs are different on Git Bash/MSYS.
wait_for_server() {
  local url="$1" pid="$2" timeout_ms="$3"
  local timeout_s=$(( timeout_ms / 1000 ))
  local deadline=$(( $(date +%s) + timeout_s ))

  while true; do
    if node -e "$PROBE_ONCE_JS" "$url" >/dev/null 2>&1; then
      return 0
    fi
    if ! kill -0 "$pid" 2>/dev/null; then
      echo "The server process exited before it became ready." >&2
      return 1
    fi
    if [ "$(date +%s)" -ge "$deadline" ]; then
      echo "Timed out after ${timeout_s}s waiting for $url." >&2
      return 1
    fi
    sleep 0.3
  done
}

start_server() {
  local mode="$1" port="$2" timeout="$3"
  local url="http://localhost:$port"
  local probe_url="http://127.0.0.1:$port/"

  echo
  echo "==> Starting Animephiliac ($mode) on port $port ..."
  echo "    Press Ctrl+C to stop."
  echo

  ( cd "$APP_DIR" && exec node "$NEXT_BIN" "$mode" -p "$port" ) &
  SERVER_PID=$!
  SERVER_PORT="$port"

  if ! wait_for_server "$probe_url" "$SERVER_PID" "$timeout"; then
    echo
    echo "Error: the $mode server did not become ready at $url. See the output above." >&2
    exit 1
  fi

  if is_msys; then
    SERVER_WIN_PID="$(listener_pid_for_port "$port" || true)"
  fi

  echo
  echo "Animephiliac is running."
  echo "  Home:    $url"
  echo "  Article: $url$URL_PATH_ARTICLE"
  echo "  Stop:    Ctrl+C"
  echo

  if should_open_browser; then
    open_browser "$url"
  fi

  local status=0
  wait "$SERVER_PID" || status=$?
  SERVER_PID=""
  SERVER_WIN_PID=""
  exit "$status"
}

check_requirements

case "$COMMAND" in
  build)
    ensure_dependencies
    run_checks
    echo
    echo "All checks passed: lint, type-check and production build."
    ;;
  test)
    ensure_dependencies
    run_checks
    PORT_VALUE="$(pick_free_port "$PORT_VALUE")"
    echo "==> Checks passed - starting the production server for testing."
    start_server start "$PORT_VALUE" 60000
    ;;
  start)
    ensure_dependencies
    if [ ! -f "$APP_DIR/.next/BUILD_ID" ]; then
      echo "==> No production build found - building first."
      ( cd "$APP_DIR" && npm run build )
    fi
    PORT_VALUE="$(pick_free_port "$PORT_VALUE")"
    start_server start "$PORT_VALUE" 60000
    ;;
  dev)
    ensure_dependencies
    PORT_VALUE="$(pick_free_port "$PORT_VALUE")"
    start_server dev "$PORT_VALUE" 120000
    ;;
esac
