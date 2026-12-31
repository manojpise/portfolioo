# Manoj Pise — Engineering Projects Portfolio & Resume Reference

> **Purpose:** Consolidated, code-verified master reference covering every project folder in `CodingSpace` (`OLD/` and `RUNNING/`), prepared for building an accurate, defensible engineering resume. All details below were verified directly from source files, build manifests, documentation, and Git histories — third-party repositories, upstream templates, and colleague-authored codebases are explicitly separated so nothing is misattributed.
>
> **Note:** All secrets, passwords, API keys, private/LAN IP addresses, and signing keys found in local files have been intentionally omitted.

## Table of Contents

- [Profile Snapshot](#profile-snapshot)
- [Cross-Project Architecture & Lineage](#cross-project-architecture--lineage)
- [Technical Skills Matrix (ATS-Ready)](#technical-skills-matrix-ats-ready)
- [Cross-Platform & Inter-Process Communication (IPC) Architecture](#cross-platform--inter-process-communication-ipc-architecture)
- [AI, Computer Vision & Agentic Integration](#ai-computer-vision--agentic-integration)
- [System Design Patterns & Engineering Architecture](#system-design-patterns--engineering-architecture)
- [Role Readiness & Competency Matrix](#role-readiness--competency-matrix)
- [Interview System-Design Talking Points](#interview-system-design-talking-points)
- [Chronological Engineering Growth Timeline (2023–2026)](#chronological-engineering-growth-timeline-20232026)
- [Deep-Dive Technical Documentation (Flagship & Active Projects)](#deep-dive-technical-documentation-flagship--active-projects)
- [Project Catalog](#project-catalog)
- [Ready-to-Copy Resume Section Templates](#ready-to-copy-resume-section-templates)
- [Third-Party, Upstream, Template & Team-Owned Codebases](#third-party-upstream-template--team-owned-codebases-do-not-claim-as-authored)
- [Corrections Made & Discrepancies Found](#corrections-made--discrepancies-found)
- [Security & Workspace Hygiene Checklist](#security--workspace-hygiene-checklist-action-items--no-secrets-shown)

---

## Profile Snapshot

- **Name:** Manoj Pise (`mpise`)
- **Primary Positioning:** **Software Application & Systems Integration Engineer** *(Desktop / Cross-Platform / Full-Stack — C++/Qt/QML, Python/PySide6, FastAPI/React, GStreamer & Cross-Protocol Integration)*
- **Flagship / Most-Worked Project:** **SRNT / MRNT** — `C++17 + Qt/QML` Ground Control Station targeting **NVIDIA Jetson** *(plus Linux `x86_64` operator consoles)*
- **Current Active Project:** **Trail Camera (`TRAIL-CAM`)** — **Python** camera UI & integration app (`Pygame/SDL2 KMSDRM`, `GStreamer`, `SQLite`, i18n, Cython ARM64 packaging on `TI AM62x/AM62A`)
- **Location:** Pune, India
- **Education:** B.E. in Computer Engineering, KJ College of Engineering and Management Research, Savitribai Phule Pune University (2021–2025) — CGPA `7.8 / 10`
- **Public Profiles:**
  - GitHub: [github.com/manojpise](https://github.com/manojpise) *(earlier repos under [github.com/manojpisepatil](https://github.com/manojpisepatil))*
  - LinkedIn: [linkedin.com/in/manojpise](https://linkedin.com/in/manojpise) *(earlier URL: `linkedin.com/in/manojpisepatil`)*
  - Portfolio / Writing / Practice: `manojpise.netlify.app` · `medium.com/@manojpise` · `leetcode.com/manojpise` · `hackerrank.com/manojpise`
- **Experience Timeline** *(from `RUNNING/1-CODE/PORTFOLIO-folder/PORTFOLIO/07SEP2026/V1/data/resume.json` — verify titles before publishing)*:
  - **Software Development Engineer** — Phoenix Group, Bitmapper Integration Technology, Pune *(May 2026 – Present)*
  - **Junior Software Developer** — Phoenix Group, Griffyn Robotech Pvt. Ltd., Pune *(Aug 2025 – Apr 2026)*
  - **Software Engineering Intern** — Phoenix Group, Griffyn Robotech Pvt. Ltd., Pune *(Apr 2025 – Jul 2025)*
  - **Full Stack Python Intern** — Edunet Foundation *(Dec 2023 – Jan 2024)*
- **Publication** *(listed in `resume.json`)*: First author, *IJDSAI* Vol. 02, Issue 06 (Nov 2024) — Blockchain-based disk rental system using IPFS.

> **Role Clarity (Honest Interview Positioning):**
> - **What I DO:** Build desktop, embedded-UI, and web applications that **connect multiple subsystems together** — configuring **GStreamer pipelines** (RTSP / UDP / SHM ingest, decode, record, restream), integrating **camera/embedded teams** (via **WebSockets**, **TCP/UDP**, **ONVIF**, **UART**, **SHM**, **SSH/SFTP**), integrating **AI teams** (via **REST APIs**, **WebSockets**, **ZeroMQ**, video streams), deploying and testing applications on **TI AM62/AM62A** and **NVIDIA Jetson Orin/Xavier** targets, and packaging them for Linux/Windows/ARM64.
> - **What I DO NOT Claim:** I am **not** a bare-metal firmware developer, Linux kernel/BSP driver engineer, FPGA/RTL designer, or ML model trainer. My strength is **application development, GStreamer video integration, cross-platform communication, and end-to-end systems integration** working alongside dedicated embedded, camera, and AI teams.

> **Profile Items to Reconcile Before Finalizing Resume:**
> 1. Standardize title between `Software Development Engineer` (`resume.json`) and `Junior Software Developer & Systems Engineer` (`PORTFOLIO/18SEP2026/V0`).
> 2. Reconcile LeetCode count (`75+` in heading vs `200+` in animated canvas inside `PORTFOLIO/18SEP2026/V0/index.html`).
> 3. Consolidate GitHub/LinkedIn handle (`manojpise` vs older `manojpisepatil`).

---

## Cross-Project Architecture & Lineage

```mermaid
flowchart LR
    subgraph Optronics["Defense, PTZ & Surveillance Lineage"]
        ONVIF_ANC["onvif_server (Upstream Team Ancestor)"] --> POLE["polemountPTZ (Feb 2026)"]
        POLE --> PTZ["PTZ ONVIF + WebRTC Recorder (Sep 2026)"]
        PTZ --> SRNT["MRNT / SRNT GCS Console (Aug 2025 - Nov 2026)"]
        SRNT --> CTRL["Controller Modular Refactor (EventBus/IChannel)"]
        SRNT --> GCS["GCS-APP Roadmap + PySide6 PoC"]
        NORTHTECH["NORTHTECH-AIcode (Jetson Tracking)"] --> GUNNER_CPP["DEMO-GUNNER (C++17 DDS/ZMQ/UART/UDP)"]
        NORTHTECH --> GUNNER_V0["Gunner Sight v0 (FastAPI/WS/SUTrack/BoT-SORT)"]
        SONY["SONY-CONTROLLER (DualSense 3D GMS Bridge)"] --> GUNNER_V0
        WEBRTC["WEBRTC (MediaMTX + WHEP PoC)"] --> SENTINEL_WEB["Sentinel 32-Ch Matrix (go2rtc + Express + PySide6)"]
        SENTINEL_QT["Sentinel Qt6/GStreamer (Oct 2025)"] --> UWC["Underwater 360° Stream/LED/Depth"]
    end

    subgraph Embedded["Embedded, Thermal & Industrial Tools"]
        BMIT["desktop-pyside (BMIT Camera Manager)"] --> THERMAL["THERMAL-CAMERA-BCCA (PySide6/QML/GStreamer)"]
        UPD["BCCA-Updater (Python-Updater)"] -.embedded in.-> BMIT
        CPB["cpb-v1.2 & VPE_board (Legacy C# WinForms)"] --> ATE["ATE Platform (Qt 6 + QML + PostgreSQL)"]
        SSDR["SSDR (aarch64 DAQ Recorder)"] <--> CHECK["CHECK-APP (Linux/Windows SSH Verifier)"]
    end
```

---

## Technical Skills Matrix (ATS-Ready)

| Category | Verified Technologies & Tools |
|---|---|
| **Languages** | C++17, Python (3.6–3.12), QML / Qt Quick, JavaScript (ES Modules), TypeScript, SQL, Bash / PowerShell, HTML5 / CSS3, C# (.NET Framework 4.8 — maintenance/reference) |
| **Target Platforms & Hardware Integration (App Layer)** | TI AM62x / AM62Ax (`aarch64` app deployment, KMS/DRM display, working knowledge of Yocto/`bitbake`/`.ipk`), NVIDIA Jetson Orin / Xavier (app integration, GStreamer HW decode, TensorRT service consumption), UART / POSIX Serial (`pyserial`, `QtSerialPort`), SocketCAN / CANopen integration (`python-can`, CiA 402), GPIO app-layer control (`libgpiod`/sysfs), STM32 UDP protocol integration, SCPI / PyVISA client, SDL2 HID / USB Gamepad, WebHID |
| **Video, Streaming & GStreamer Integration** | GStreamer 1.0 pipeline configuration (`rtspsrc`, `udpsrc`, `shmsrc`, `appsink`, `x264enc`, `mp4mux`, `nvv4l2decoder`, `vaapih264dec`, `avdec_h264/h265`, `kmssink`, `gstd`, `GstRtspServer`), RTSP (TCP/UDP), RTP, WebRTC / WHEP (`MediaMTX`, `go2rtc`), `ffmpeg.wasm`, OpenCV, V4L2 camera capture |
| **Cross-Platform Communication & IPC** | REST APIs (HTTP/HTTPS, FastAPI, Flask, Express, `libcurl`, `QNetworkAccessManager`, `requests`), WebSockets (`QWebSocket`, `FastAPI`, `Flask-SocketIO`, Browser WS), TCP/UDP sockets, ONVIF (SOAP 1.2 / Spyne / WS-Discovery), ZeroMQ IPC, Eclipse CycloneDDS, Apache Kafka (`confluent-kafka`), POSIX Shared Memory, SSH/SFTP (`paramiko`), ICMP, JSON file-state IPC, Chrome CDP, Model Context Protocol (MCP) |
| **AI & Vision Integration (Consumer / Orchestrator)** | Integrating AI-team APIs & tracking services (`FastAPI`, `WebSocket`, `ZeroMQ`, MJPEG/RTSP feeds), configuring/consuming Jetson `TensorRT`/ONNX inference backends (`YOLO`, `DaSiamRPN`, `SUTrack`, `BoT-SORT`, `FastReID`, `Norfair`), thermal/image pipeline wiring (NUC, AGC, CLAHE, fusion, stabilization), OpenCV KCF/CSRT, `cactus_compute` (`Mirage`), **Model Context Protocol (MCP)** tool servers |
| **Desktop & GUI Frameworks** | Qt 5 (5.12 / 5.15) & Qt 6 (6.2–6.11), PySide6, PyQt5, Pygame (KMS/DRM, Pango/Cairo shaping), CMake, qmake, Ninja |
| **Web, Backend & APIs** | FastAPI, Flask, Flask-SocketIO, Django (5.0 / 5.1), Node.js, Express (4 / 5), React (18 / 19), Vite, Tailwind CSS, TanStack Query, Three.js, Lenis, ReportLab, OpenPyXL, Chrome Extensions (Manifest V3 / CDP) |
| **Databases & Auth** | PostgreSQL (`QPSQL`, `asyncpg`), SQLite (`aiosqlite`), SQLAlchemy 2.0, Alembic (37+ migrations), JWT, RBAC, bcrypt / passlib, AES-256-CBC, Google OAuth 2.0 / Photos API / Drive API, TOTP (`pyotp`) |
| **System Design & Architecture** | Producer–Consumer Concurrency, Bounded Ring Buffers & Backpressure, Finite State Machines (FSM), Event-Driven / Pub-Sub Microservices, Hardware Abstraction Layers (HAL), Command Queuing / ACK Sequencing / Deduplication, Zero-Transcode Media Relays, DRM Master Handoff, Fault Tolerance & Watchdogs, Offline Hardware Simulation, Monolith-to-Plugin Decomposition |
| **Packaging, DevOps & Testing** | Docker & Docker Compose, AppImage (`appimage-builder`, `appimagetool`, `linuxdeployqt`, static `type2-runtime`), PyInstaller (Linux/Windows), NSIS, Cython ARM64 cross-compilation, `systemd` services & kiosk lockdown, Cloudflare Tunnel (`cloudflared`), Netlify, Vercel, `pytest`, Node test runner, Git |

---

## Cross-Platform & Inter-Process Communication (IPC) Architecture

> **Core Strength — Cross-Team Systems Integration:** Rather than writing low-level firmware or training ML models, my day-to-day role is **connecting multiple specialized teams' systems into one cohesive, reliable application** — translating protocols, configuring **GStreamer** pipelines, managing state/reconnects, and presenting real-time controls and telemetry to operators.

### Cross-Team Integration Model

| Collaborating Team / Subsystem | How My Applications Communicate With Them | Concrete Real-World Examples |
|---|---|---|
| **Camera & Embedded Teams** *(TI AM62/AM62A, Jetson, FPGA, STM32)* | **WebSockets** (`QWebSocket`), **TCP command sockets** (`:10080`), **UDP binary packets**, **ONVIF (SOAP 1.2)**, **UART/Serial**, **RTSP/RTP/SHM video streams**, **JSON state files**, **SSH/SFTP** | `BMP-DNS` telemetry/command sync via `QWebSocket`; `MRNT` ACK-queued TCP + LRF polling; `THERMAL-CAMERA-BCCA` TCP control + GStreamer UDP/H.264 ingest; `PTZ` ONVIF + CANopen integration; `BodyCamera` JSON UI-state sync; `CHECK-APP` agentless SSH/ICMP verification; `BCCA-Updater` USB/Ethernet SFTP deployment |
| **AI / Computer Vision Team** *(Jetson Orin/Xavier, FastAPI servers)* | **REST APIs** (HTTP POST/GET), **WebSockets**, **ZeroMQ IPC**, **RTSP / MJPEG annotated feeds** | `MRNT` `AiClient` calling `/tracking/*`, `/tracking_mode/*`, `/camera_mode/*`, `/zoom/*`; `SONY-CONTROLLER` (`sony.js`/GCS SDK) driving `Gunner Sight v0` (`:8090`) via REST + WS; `DEMO-GUNNER` `ai_service` bridging ZMQ IPC to Python AI; `CACTUS` wrapping `Mirage` inference with KCF tracking |
| **Video Pipeline & Streaming Layer** *(GStreamer / MediaMTX / go2rtc)* | Configuring **GStreamer 1.0** pipelines (`rtspsrc`, `udpsrc`, `shmsrc`, `appsink`, `x264enc`, `nvv4l2decoder`, `vaapih264dec`, `kmssink`) & **WebRTC/WHEP** relays | Ingesting RTSP/SHM/UDP streams into Qt/QML (`MRNT`, `UNDER_WATER_360`, `Sentinel`, `THERMAL-CAMERA-BCCA`), multi-threaded MP4 recording, `ShmToRtsp` dynamic H.264/H.265 SPS relay, `Sentinel` 32-channel `go2rtc` WebRTC matrix |
| **Operator, Hardware Input & QA Teams** | **SDL2 HID**, **Gamepad API**, **WebHID**, **PyVISA/SCPI**, **Kafka topics**, **mock simulators**, **cross-platform installers** | `MRNT` USB joystick + `PowerController`; `SONY-CONTROLLER` DualSense 3D WebHID bridge; `Kafka` IMU/LRF telemetry producer; `MenuTrace` Keithley SMU QC bridge; offline mock servers (`dummy_server.py`, `dummy.py`, `SONY-CONTROLLER/dummy/`) enabling UI/integration testing without waiting on hardware |

### Detailed Protocol Matrix

Every **cross-platform, cross-device, network, IPC, and hardware communication protocol** integrated across the workspace — mapped directly to real modules and use cases:

| Protocol / Transport | Pattern & Direction | Serialization / Framing | Libraries & Implementations | Where Used (Verified Projects) |
|---|---|---|---|---|
| **REST APIs (HTTP/HTTPS)** | Request–Response, Client–Server, Browser ↔ Edge/Backend | JSON, Multipart, MJPEG, File/Excel/PDF | `FastAPI`, `Flask`, `Express 4/5`, `libcurl`, `QNetworkAccessManager`, `requests`, `aiohttp`, `httpx`, `fetch` | `MRNT/SRNT` (`AiClient`, `JoystickController`), `PTZ`, `Sentinel`, `Gunner Sight v0` (`:8090`), `MenuTrace` (80 route decorators), `Google Photos`, `NORTHTECH-AIcode` (`:8080`), `Kafka` (`RealGimbalClient` `/get_imu`) |
| **WebSockets (Full-Duplex)** | Bidirectional real-time telemetry, control & live logs | JSON event frames, text logs | `QWebSocket`, `FastAPI` WebSocket, `Flask-SocketIO`, Browser `WebSocket`, Python `asyncio`/`websockets` | `BMP-DNS` (front/rear sight telemetry + `dummy_server.py`), `Gunner Sight v0` (`/ws`), `SONY-CONTROLLER` (`sony.js` terminal), `Google Photos` (`/ws/{job_id}`), `Kafka` web panel (`:5050`) |
| **Raw & Queued TCP Sockets** | Persistent connection, ACK-sequenced queue, request–reply | Raw bytes, newline ASCII commands (`STATUS`, `SET FPS`, `LRF`), CSV-like payloads | `QTcpSocket`, Python `socket` | `MRNT/SRNT` (`CameraClient` w/ ACK queue & 500 ms LRF dedup), `PTZ` (`:10080` optics/ISP), `THERMAL-CAMERA-BCCA` (`:10080`), `UNDER_WATER_360` (`SerialHandler` TCP PWM + depth), `Kafka` (`RealLRFClient`) |
| **UDP Datagrams & Binary Protocols** | Connectionless low-latency control, discovery & streaming | Custom binary struct (`0x474d` magic, v1), RTP/H.264, JSON/discovery | POSIX UDP sockets, GStreamer `udpsrc` | `DEMO-GUNNER` (`gimbal_service` ↔ STM32 `:56000/56001`), `THERMAL-CAMERA-BCCA` (RTP `:4781`), `MRNT/SRNT` (UDP video), `desktop-pyside` (UDP device discovery), `Barrel_ABCR_scripts` (`gyro_udp.py`) |
| **ZeroMQ (IPC Bus)** | Local multi-process Pub/Sub & broker routing | Slash-delimited IPC topics (`ipc:///tmp/*_bus`) | `libzmq` / `cppzmq`, `pyzmq` | `DEMO-GUNNER` (`ccc_master`, `camera_service`, `gimbal_service`, `ai_service`, `ai_zmq_service.py`), `Gunner Sight v0` (ZMQ listener loop) |
| **Eclipse CycloneDDS** | Data-centric Pub/Sub across LAN (UI ↔ Jetson Orin) | Typed IDL struct (`GMS_Command`), `RELIABLE` + `TRANSIENT_LOCAL` QoS | `ddsc` / `cyclonedds` | `DEMO-GUNNER/2-jun-2026/QML-UI` (`dds_write()` directly to Orin), `DEMO-GUNNER` `ccc_master` DDS dot-topics |
| **Apache Kafka** | High-throughput asynchronous event streaming | JSON envelopes (`OP_INTERCEPT_MISSION`, `OP_UPDATE_INTERCEPT`), `lz4`, `acks=1`, `linger.ms=5` | `confluent-kafka` | `KAFKA` (`kafka_Controller_producer.py` → `sensor.intercept.data` topic) |
| **ONVIF (SOAP 1.2 / XML)** | Standards-compliant IP camera discovery & control | SOAP 1.2 XML envelopes, WS-Discovery multicast | `Spyne 2.14`, `WSDiscovery`, `valkka-onvif`, `onvif-zeep` | `PTZ` & `polemountPTZ` (13 services: `device`, `media`, `media2`, `ptz`, `imaging`, `event`, `analytics`, `recording`, `replay`, `search`, `receiver`, `deviceio`, `subscription_manager`) |
| **POSIX Shared Memory (SHM)** | Zero-copy intra-host frame handoff | Raw pixel frames (`BGR`/`I420`/`NV12`) or H.264/H.265 NAL bitstreams | GStreamer `shmsrc`, Python `multiprocessing.shared_memory` | `MRNT/SRNT` (`GStreamerVideoRTSP` & `GStreamerRecorder`), `KAFKA/ShmToRtsp` (SPS-parsed auto-detect relay) |
| **WebRTC / WHEP / MSE / RTSP** | Sub-second browser & desktop live video fan-out | SDP/ICE (`WebRTC`), WHEP HTTP signaling, H.264/H.265 RTP over RTSP TCP/UDP | `go2rtc` v1.9.14, `MediaMTX`, `GstRtspServer`, `RTCPeerConnection`, `MediaRecorder`, `ffmpeg.wasm` | `WEBRTC`, `PTZ` (dual-stream WHEP recording + remux), `Sentinel` (32-ch `go2rtc`), `MRNT/SRNT`, `UNDER_WATER_360`, `KAFKA/ShmToRtsp` (`:8555/live`) |
| **Serial / UART / Field Buses** | Point-to-point & multi-drop embedded control | Single-byte ASCII (`i`/`e`/`d`/`o`/`c`), HEX / ASCII (`CR`/`LF`/`CRLF`) / MSG frames, radar `x/y/z/v`, CiA 402 CANopen SDO | `pyserial`, `QtSerialPort`, POSIX UART, `python-can` (`SocketCAN` `main_mcan0` @ 1 Mbps) | `SSDR` (dual Jetson UART), `3-stream-application` (ATTO shutter), `DEMO-GUNNER` (FPGA UART), `NORTHTECH-AIcode` (`am62_radar.py`), `PTZ` (yaw/pitch servos `0x01`/`0x02`) |
| **Instrument, GPIO & Sensor I/O** | Direct Linux kernel / lab equipment control | SCPI ASCII commands, sysfs values, Linux input events, V4L2 frames | `PyVISA` (`TCPIP0::...::5025::SOCKET`), `libgpiod`, `/sys/class/gpio`, I2C expander sysfs, `linux/input.h`, V4L2 | `MenuTrace` (Keithley SMU QC agent), `BodyCamera` (LEDs/IR/buttons/lux), `SSDR` (GPIO HAL), `3-stream-application` (V4L2 14-bit thermal) |
| **HID / Controller Input Bridges** | Browser/Desktop-to-Hardware proportional actuation | Analog stick axes w/ deadzone, button-to-REST maps, LED/rumble output reports | `SDL2` HID, Browser `Gamepad API`, **`WebHID`** (DualSense) | `MRNT/SRNT` (`JoystickController`), `PTZ` (`joystick.js`), `SONY-CONTROLLER` (`sony.js`, `19NOV2026` WebHID, `23NOV2026/V0/GCS`) |
| **SSH / SFTP / ICMP (Agentless Ops)** | Cross-platform remote deployment, telemetry & diagnostics | SSH exec (`/proc`, `/sys`, `df`, `ip`), SFTP binary transfers, ICMP echo | `paramiko`, `subprocess` `ping`, `ssh`/`systemctl` | `CHECK-APP` (Linux & Windows → Jetson `aarch64`), `BCCA-Updater` (USB RNDIS/ETH subnet + 3 deploy modes), `TRAIL-CAM` (SFTP deploy), `MRNT/SRNT` (`PowerController`) |
| **JSON File-State IPC** | Lightweight daemon ↔ UI sync on embedded Linux | JSON snapshots on disk (`camera_state.json`, `ui_state.json`) | `nlohmann::json`, Qt `SqliteManager` / file services | `BodyCamera` (`writeUiStateFile()` sync between C++ daemon & QML app) |
| **Chrome DevTools Protocol (CDP)** | Browser extension ↔ renderer viewport emulation | `chrome.debugger` (`1.3`) JSON-RPC | Chrome MV3 `service-worker.js` | `wordpress/17JUL2026/resolution-switcher-extension` (`Emulation.setDeviceMetricsOverride`) |
| **Model Context Protocol (MCP)** | LLM Agent ↔ External API tool calling | JSON-RPC tool schemas over stdio | Python `mcp[cli]` (`21` `@mcp.tool()` endpoints) | `RUNNING/1-CODE/ANTIGRAVITY` (`angelone-mcp` / AngelOne SmartAPI) |

### Cross-Platform Runtime Compatibility Delivered
- **Desktop OS Portability:** Built apps targeting **Ubuntu 20.04 / 22.04 / 24.04 (`x86_64`)** and **Windows 10 / 11** (`CHECK-APP`, `THERMAL-CAMERA-BCCA`, `BMIT Camera Manager`, `ATE`), plus browser-based cross-OS control clients (`Sentinel`, `PTZ`, `SONY-CONTROLLER`, `MenuTrace`, `Google Photos`, `TEST-APP-USING-WEB`).
- **Python & Qt Version Compatibility Layers:** Authored `qt_compat.py` in `SSDR`/`CHECK-APP` bridging **Python 3.6.9 – 3.12** and **PySide6 (Qt 6)** ↔ **PyQt5 (Qt 5.9+)** with automatic software-render / reduced-motion detection over SSH.
- **CPU Architecture Targets:** **`x86_64`** (developer/GCS Linux & Windows workstations) and **`aarch64` / ARM64** (`TI AM62x / AM62Ax`, `NVIDIA Jetson Orin / Xavier`, `NXP i.MX8MM EVK`).
- **Browser ↔ Native Co-Design:** Paired web clients (WebRTC, WebHID, Web Crypto AES-256-CBC, `BarcodeDetector`/`jsQR`) seamlessly with native Linux/embedded backends (`encrypt_service.py`, `FastAPI`, `go2rtc`, `MediaMTX`, `GStreamer`).

---

## AI, Computer Vision & Agentic Integration

> **Scope Clarification:** Across defense/camera projects, dedicated AI/vision teams train and optimize the neural networks; my focus is **integrating those models/services into real-time applications** (REST/WebSocket/ZeroMQ control, live video overlay/stream consumption, parameter tuning UIs, and decoupling inference from frame rendering) plus building personal **MCP / LLM tool integrations**.

| AI / Vision Layer | Techniques & Frameworks Verified | Implementation Highlights & Projects |
|---|---|---|
| **Edge Inference & Acceleration** | `TensorRT` (FP16 & DLA engines), `ONNX` export/runtime, `PyCUDA`, `jetson-utils`, `cactus_compute` (`Mirage`) | Jetson Orin/Xavier runtime packages (`NORTHTECH-AIcode`, `DEMO-GUNNER/14-may-2026`, `Gunner Sight v0`), DLA offloading (`vgg16_features_dla.engine`, `reid_dla0.engine`), `CACTUS` RTSP POC |
| **Object Detection & Single/Multi-Object Tracking** | `YOLOv5` / `YOLOv7` (drone, ship, VisDrone, COCO, navy), `DaSiamRPN`, `SUTrack` (RGB-T), `BoT-SORT`, `FastReID`, `Norfair`, `OpenCV KCF/CSRT`, `DroTrack` (VGG16 + Fuzzy C-Means), `AprilTag` | Integrated end-to-end target lock/unlock, click/draw-box selection, next/prev target cycling, and tracker API control in `Gunner Sight v0`, `NORTHTECH-AIcode`, and `CACTUS` |
| **Sensor Fusion & State Estimation** | RGB-T homography calibration (`H_1x`–`H_14x`), `FilterPy` **3D Kalman Filter**, homography camera-motion compensation | Real-time Day + Thermal overlay (`Fusion/realtime_fusion.py`), interactive fusion shift/save REST endpoints, UART radar `(x, y, z, v)` 3D tracking (`am62_radar.py`), `BMP-DNS` Fusion Calibration HUD |
| **Thermal ISP & Image Enhancement** | 14-bit YUYV unpacking, bad-pixel replacement, flat-field gain maps, 2-point & shutter NUC, exponential-smoothing AGC, `CLAHE`, `COLORMAP_INFERNO`, `RAFT` optical flow FP16, `Gyro EIS`, CUDA Farneback stabilization, Dehaze / Dark Channel / Derain, thermal radiometry | Full real-time Python/OpenCV ISP in `ATTO` (`3-stream-application`), enhancement/EIS pipeline endpoints (`/enhance/*`) in `Gunner Sight v0`, CUDA flow stab (`stab.cpp`), `irpythermal.py` |
| **Hybrid Async Inference Architecture** | Decoupled inference thread + high-FPS lightweight tracker / UI thread | Prevents heavy VLM/detector latency from stalling live video: `CACTUS` runs `Mirage()` every `0.7 s` on a daemon thread while main loop tracks at full FPS via OpenCV KCF; `Gunner Sight` isolates ZMQ/FastAPI/TensorRT pipelines |
| **Agentic AI & MCP Integration** | **Model Context Protocol (MCP)** (`mcp[cli]`), structured tool schemas, automated 2FA session auth (`pyotp`), `google-genai` SDK | Built `STOCK-AI` (`angelone-mcp`) exposing **21 typed `@mcp.tool()` actions** to Antigravity IDE for natural-language portfolio inspection, market queries, and order/GTT execution; experimented with `google-genai` (`gemini.py`) |
| **AI-Assisted Engineering Workflow** | Multi-agent prototyping, architectural audits, automated doc generation | Used AI-assisted workflows to scaffold `ShmToRtsp`, `MRNT` audit roadmaps, and `API_DOC.docx` auto-generation while verifying and maintaining codebases directly |

---

## System Design Patterns & Engineering Architecture

### Verified Design Patterns Catalog

| System Design Pattern | Concrete Implementation in `CodingSpace` | Engineering Problem Solved / Trade-Off |
|---|---|---|
| **1. Bounded Ring Buffer & Backpressure** | `SSDR`: `256 × 64 KB` fixed ring buffer (`RLock` + `Condition` + sequence counters + `BufferOverflowError`) | Guarantees deterministic memory footprint and **zero silent data drops** during bursty dual-UART recording onto NVMe/SSD |
| **2. Finite State Machine (FSM)** | `SSDR` (`IDLE → READY → RECORDING → STOPPING → ERROR`); `BCCA-Updater` (4-step gated deploy); `Google Photos` (download → upload → pause/confirm-delete → re-upload) | Prevents illegal state transitions, race conditions, and destructive actions (e.g., deleting photos or restarting services before transfer/validation succeeds) |
| **3. Message-Bus / Microservices Decoupling** | `DEMO-GUNNER` (`ccc_master` translating CycloneDDS ↔ 8 ZMQ IPC buses); `PTZ/03SEP2026/Controller` (`EventBus` + `IChannel` + `ProtocolEngine`) | Isolates hardware failures, mixes C++ and Python processes cleanly, and replaces tight UI-to-socket coupling with typed contracts |
| **4. Producer–Consumer & Worker Thread Isolation** | `QThread` workers (`SSDR`, `CHECK-APP`, `ATTO`, `MRNT`, `THERMAL-CAMERA-BCCA`), double-buffered `DecodeWorker` (`Sentinel`), decoupled 20 Hz IMU + 10 Hz LRF threads (`Kafka`), async `detection_worker` (`CACTUS`) | Keeps GUI rendering smooth and prevents slow I/O (serial, SSH, disk, GStreamer, neural inference) from blocking event loops or dropping samples |
| **5. Hardware Abstraction Layer (HAL) & Graceful Fallback** | `SysFsGpioBackend` / `MockGpioBackend` (`SSDR`); `nvv4l2decoder` ↔ `avdec_h264` (`THERMAL-CAMERA-BCCA`); PostgreSQL `asyncpg` ↔ SQLite `aiosqlite` (`GOOGLE_PHOTOS`); `qt_compat.py` (PySide6 ↔ PyQt5); `BarcodeDetector` ↔ `jsQR` (`TEST-APP-USING-WEB`) | Enables identical application code to run on Jetson/AM62 hardware, developer laptops, CI/pytest, and browsers with zero source edits |
| **6. Command Queue, ACK Sequencing & Deduplication** | `MRNT` `CameraClient` (`QTcpSocket` sequential write → ACK → next + deduplicated 500 ms LRF polling); `SONY-CONTROLLER` 50 ms command throttle | Prevents TCP half-duplex command flooding and keeps sluggish embedded controllers synchronized without stale backlog buildup |
| **7. Zero-Transcode Media Relay & Bitstream Parsing** | `ShmToRtsp` (ITU-T H.264/H.265 SPS Exp-Golomb parser choosing RTP passthrough vs `x264enc zerolatency`); `go2rtc` 32-ch RTSP→WebRTC; `ffmpeg.wasm` client-side remux | Eliminates expensive CPU video transcoding when codecs match, scaling to 32 simultaneous browser channels at low latency |
| **8. Display Ownership / DRM Master Handoff** | `TRAIL-CAM` (`fcntl.ioctl` `DRM_IOCTL_DROP_MASTER` / `SET_MASTER` between Pygame KMSDRM and GStreamer `kmssink`) | Allows X11-less embedded GUI and hardware-accelerated VPU video playback to share `/dev/dri/card0` cleanly without display lockups |
| **9. Fault Tolerance, Watchdogs & Self-Healing** | Auto-reconnecting `QWebSocket` (`BMP-DNS`) & TCP (`THERMAL-CAMERA-BCCA`); `tenacity` retries (`Google Photos`); joystick freeze/disconnect watchdog (`MRNT`); `.bak` rollback + `_guard_path()` (`BCCA-Updater`); `systemd` `Restart=always`; disk watchdog (`SSDR`); atomic CSV/JSON export (`CHECK-APP`); TTL/LRU session store (`Google Photos` V1); 32-bit layered error bitfield (`DEMO-GUNNER`) | Ensures field survivability on unstable networks, flaky USB hardware, full disks, and unattended kiosk devices |
| **10. Observability & Diagnostics** | Rotating file loggers w/ 15-day retention (`BMP-DNS`), state-change log deduplication, BITE diagnostics HUD (`info.qml`), daily/structured logs (`ATE`), `Flask-SocketIO` live log streaming (`Kafka`), `/api/system/stats` + port-554 TCP health sweep (`Sentinel`) | Turns silent embedded failures into inspectable telemetry without attaching a debugger in the field |
| **11. Security & Least-Privilege Design** | JWT + RBAC (`Admin`/`Manager`/`Engineer`), `bcrypt`/`passlib`, AES-256-CBC + SHA-256 key derivation + prepended 16-byte IV, TOTP 2FA (`pyotp`), minimal OAuth scope (`drive.metadata.readonly`), Cloudflare Zero-Trust tunnels, `systemd` hardening (`NoNewPrivileges`, `PrivateTmp`, `ProtectSystem=full`), never persisting SSH passwords (`CHECK-APP`), `_guard_path()` blocking system directories | Applies defense-in-depth across web, desktop, and kiosk deployments *(with open local-hygiene items tracked at the bottom)* |
| **12. Hardware-in-the-Loop Offline Simulation** | `BMP-DNS/dummy_server.py` (WS), `Kafka/dummy.py` (HTTP IMU + TCP LRF), `DEMO-GUNNER/fpga_uart_sim.py`, `SONY-CONTROLLER/dummy/` (full API bench), `CHECK-APP/dummy_simulator.py`, `Google Photos` Demo Modes | Unblocks parallel UI/backend development and automated QA (`108` + `67` `pytest` functions) without physical cameras, gimbals, or cloud quotas |
| **13. Cross-Platform Build & Release Engineering** | Docker Ubuntu 20.04 `GLIBC ≤ 2.31` builders, static C self-extracting ELF launcher (`MRNT_BUNDLE_V1`), AppImage, Cython ARM64 cross-compile (`33` `.so` modules), PyInstaller `--onefile`, NSIS, Yocto `bitbake` `.ipk`, Docker Compose, Vercel/Netlify serverless | Produces reproducible, zero-dependency field binaries across Ubuntu 20.04–24.04, Windows 10/11, and ARM64 SoCs |

---

### System Design Case Studies (Verified Architectures)

#### Design 1 — Real-Time Dual-Sensor Defense GCS & Edge AI Pipeline (`MRNT` + `PTZ` + `Gunner Sight` + `Kafka`/`ShmToRtsp`)

```mermaid
flowchart LR
    subgraph Operator["Operator Console (x86_64 Linux / Browser)"]
        GUI["MRNT Qt5/QML GCS\n(GStreamer + SDL2 HID)"]
        PAD["SONY DualSense\n(WebHID / Gamepad SDK)"]
    end

    subgraph Edge["Jetson Orin / Xavier Payload (ARM64)"]
        PTZ_SRV["PTZ Server (Flask + Spyne)\n13 ONVIF Services + CANopen 1 Mbps"]
        AI_SRV["Gunner Sight v0 (FastAPI :8090)\nTensorRT: SUTrack / BoT-SORT / FastReID"]
        SHM["POSIX SHM / GStreamer\nH.264/H.265 Frames"]
        RTSP["ShmToRtsp / go2rtc / MediaMTX\n(Zero-Transcode Relay)"]
        KAFKA_P["Kafka Producer (lz4)\n20 Hz IMU + 10 Hz LRF"]
    end

    subgraph HW["Optronics & Actuators"]
        CAM["Day / Thermal Sensors\n& LRF (TCP :10080)"]
        CAN["Yaw / Pitch Servos\n(SocketCAN CiA 402)"]
    end

    GUI -- "HTTP REST / TCP Queue\n(500ms LRF Dedup)" --> PTZ_SRV
    GUI -- "HTTP REST (/tracking, /zoom)" --> AI_SRV
    PAD -- "HTTP + WS (50ms Throttle)" --> AI_SRV
    PTZ_SRV -- "CANopen SDO" --> CAN
    PTZ_SRV -- "TCP Commands" --> CAM
    CAM --> SHM
    SHM --> RTSP
    RTSP -- "RTSP/TCP or WebRTC WHEP" --> GUI
    RTSP -- "WebRTC" --> PAD
    CAM -- "IMU / LRF Telemetry" --> KAFKA_P
    KAFKA_P -- "sensor.intercept.data" --> BROKER["Kafka Broker"]
```

#### Design 2 — Zero-Drop Embedded DAQ & Agentless Verification (`SSDR` + `CHECK-APP`)

```mermaid
flowchart LR
    subgraph Host["Verification Laptop (Linux AppImage / Windows .exe)"]
        CHK["CHECK-APP (PySide6/QML)\nParamiko SSH + ICMP + Charts"]
        SIM["DummySimulator\n(Offline QA Mode)"]
    end

    subgraph Target["Jetson Xavier (aarch64 AppImage)"]
        UART["COM1 / COM2 UART\n(QThread SerialWorkers)"]
        RB["Fixed Ring Buffer\n256 x 64 KB (RLock + Cond)\nExplicit Overflow Error"]
        FSM["Recording FSM\nIDLE->READY->REC->STOP"]
        WR["WriterWorker (QThread)\n.bin + JSON Sidecar"]
        GPIO["GPIO HAL\nSysFs / Mock"]
        WD["Disk Capacity Watchdog"]
        NVME["NVMe / SSD Storage"]
    end

    CHK -- "Agentless SSH (/proc, /sys, df, ip)\n+ Bidirectional ICMP" --> Target
    SIM -. "Fallback" .- CHK
    UART --> RB --> WR --> NVME
    FSM --> WR
    WD --> FSM
    GPIO --> FSM
```

#### Design 3 — Multi-Service Hardware Control & Manufacturing Traceability (`DEMO-GUNNER` + `MenuTrace`)

```mermaid
flowchart LR
    subgraph GMS["DEMO-GUNNER Multi-Process Architecture"]
        UI_QML["Qt5 QML UI\n(CycloneDDS IDL)"] -- "GMS_Command\nRELIABLE + TRANSIENT_LOCAL" --> CCC["ccc_master Router\n(DDS <-> ZMQ IPC)"]
        CCC <--> CAM_SVC["camera_service\n(ZMQ -> POSIX UART)"]
        CCC <--> GIM_SVC["gimbal_service\n(ZMQ -> Binary UDP 0x474d)"]
        CCC <--> AI_SVC["ai_service\n(ZMQ -> Python AI)"]
    end

    subgraph MT["MenuTrace Full-Stack QC Platform"]
        REACT["React 19 + Vite + Tailwind\n(html5-qrcode Scanner)"] -- "JWT REST + RBAC" --> FAPI["FastAPI 0.115 (9 Routers)\nSQLAlchemy 2.0 + Alembic"]
        FAPI --> SQLITE["SQLite (menutrace.db)\n+ OpenPyXL / API_DOC.docx"]
        AGENT["PyVISA / SCPI Agent\n(15s Heartbeat Trigger)"] <--> FAPI
        AGENT <--> SMU["Keithley SMU\n(:5025::SOCKET)"]
        TUN["Cloudflare Zero-Trust\n(cloudflared)"] --> FAPI
    end
```

---

## Role Readiness & Competency Matrix

Use this matrix to tailor your resume version depending on the role you are targeting *(recommended: lead with **Application & Systems Integration** — not low-level kernel/BSP/firmware or ML research)*:

| Target Role | Fit | Primary Projects to Lead With | Core Keywords Verified in Code |
|---|---|---|---|
| **Software Application & Systems Integration Engineer** *(Recommended Primary)* | **Best Fit** | **★ `SRNT/MRNT` (Jetson, C++/QML)**, **🟢 `TRAIL-CAM` (Python, Current)**, `BMP-DNS`, `PTZ`, `SONY-CONTROLLER` + `Gunner Sight`, `SSDR`/`CHECK-APP` | `Cross-Platform Comm`, `WebSockets`, `REST API`, `TCP/UDP`, `GStreamer`, `RTSP/WebRTC`, `ZeroMQ`, `CycloneDDS`, `Kafka`, `Qt/QML`, `PySide6`, `Pygame KMSDRM`, `Jetson`/`AM62` Integration |
| **C++ / Qt / QML Desktop Application Developer** | Strong | `MRNT/SRNT`, `BMP-DNS`, `Sentinel`, `UNDER_WATER_360`, `THERMAL-CAMERA-BCCA` | `C++17`, `Qt 5/6`, `QML`, `CMake`, `QThread`, `QWebSocket`, `QTcpSocket`, `SDL2 HID`, `GStreamer appsink`, `AppImage`, `GLIBC ≤ 2.31` |
| **Video Streaming / GStreamer & Protocol Engineer** | Strong | `Sentinel` (32-ch), `PTZ` (ONVIF + WHEP), `Kafka`/`ShmToRtsp`, `WEBRTC`, `UNDER_WATER_360` | `GStreamer 1.0`, `RTSP/RTP`, `WebRTC/WHEP`, `go2rtc`, `MediaMTX`, `ffmpeg.wasm`, `ONVIF SOAP 1.2`, `SHM`, `H.264/H.265 SPS`, `Hardware Decode Fallback` |
| **Python Backend / Full-Stack Engineer** | Strong | `MenuTrace`, `Google Photos V1/V2`, `Kafka`, `STOCK-AI MCP`, `Sentinel Web` | `FastAPI`, `Flask-SocketIO`, `Django 5`, `SQLAlchemy 2.0`, `Alembic`, `PostgreSQL`, `WebSockets`, `Kafka`, `React 19`, `TypeScript`, `Tailwind`, `OAuth 2.0`, `JWT/RBAC`, `Docker` |
| **Build, Packaging & Field Tooling Engineer** | Solid | `CHECK-APP`, `BCCA-Updater`, `MRNT` packaging, `TRAIL-CAM` deploy pipeline | `Docker`, `AppImage`, `PyInstaller`, `NSIS`, `Cython ARM64`, `Paramiko SSH/SFTP`, `systemd` kiosk lockdown, `cloudflared`, `pytest` |

> **Roles to Avoid Over-Claiming For:** Bare-metal firmware / microcontroller driver dev, Linux kernel / BSP / device-tree authoring, FPGA/RTL design, and ML model training/research. Describe TI AM62/AM62A and NVIDIA Jetson honestly as **target platforms you deploy to, configure GStreamer pipelines on, and integrate via APIs/sockets/UI**.

---

## Interview System-Design Talking Points

Concrete engineering decisions from your actual repositories that stand out in technical interviews:

1. **Why `SSDR` uses a fixed `256 × 64 KB` ring buffer with `BufferOverflowError`:** Embedded DAQ must never silently drop samples or OOM on unbounded queues; explicit overflow surfacing lets the FSM transition cleanly to `ERROR` while alerting operators.
2. **How `TRAIL-CAM` solved X11-less video playback (`DRM_IOCTL_DROP_MASTER`):** Running Pygame KMSDRM and GStreamer `kmssink` concurrently contends for `/dev/dri/card0` master ownership; dynamically dropping and re-acquiring DRM master eliminates display lockups while keeping hardware VPU decode.
3. **Why `ShmToRtsp` parses H.264/H.265 SPS Exp-Golomb bitstreams:** Shared memory carries raw NAL streams without container metadata; parsing SPS dynamically extracts exact dimensions and decides zero-CPU RTP passthrough vs `x264enc zerolatency` fallback automatically.
4. **Why `MRNT`'s `CameraClient` uses a sequential ACK queue + 500 ms LRF deduplication:** Embedded camera controllers choke under concurrent unsequenced TCP bursts; serializing commands behind ACKs and collapsing redundant periodic LRF polls prevents queue starvation.
5. **Monolith-to-modular lesson (`MRNT` → `Controller` → `GCS-APP`):** Diagnosed real bottlenecks in a 5.9k-line `main.qml`, CPU-RAM frame copies via `QQuickImageProvider`, and `libcurl` calls embedded inside `JoystickController`; designed `EventBus`, `IChannel`, and `ProtocolEngine` interfaces to decouple UI, transport, and protocols.
6. **Two architectures for the same problem (`Google Photos` V1 vs V2):** V1 chose a zero-bandwidth Partner Sharing wizard using minimal `drive.metadata.readonly` OAuth scope (zero server media storage, high privacy), whereas V2 automated full transfer with `FastAPI` + async SQLAlchemy (`PostgreSQL` with `SQLite` fallback) + WebSocket job progress.
7. **Why Docker Ubuntu 20.04 (`GLIBC ≤ 2.31`) for AppImages (`MRNT` & `CHECK-APP`):** Linux binaries link forward against newer glibc (`2.35`/`2.39`), never backward; building inside Focal ensures a single AppImage runs across Ubuntu 20.04, 22.04, and 24.04 field machines.
8. **Offline hardware-in-the-loop simulation discipline:** Building lightweight mock servers (`dummy_server.py`, `dummy.py`, `fpga_uart_sim.py`, `SONY-CONTROLLER/dummy/`, `MockGpioBackend`) decoupled UI/protocol verification from scarce defense hardware and enabled `108` + `67` automated `pytest` tests.
9. **Hybrid async AI inference (`CACTUS` & `Gunner Sight`):** Decoupling slower detection/VLM inference onto a background thread while running lightweight KCF / Kalman tracking on the display loop keeps operator video responsive without GPU saturation.

---

## Chronological Engineering Growth Timeline (2023–2026)

| Period | Primary Focus | Key Verified Projects / Milestones |
|---|---|---|
| **Dec 2023 – Apr 2025** | Web, Python & Foundations | Edunet Foundation internship; `IJDSAI` IPFS paper (Nov 2024); `internn` & `fierceLeap` (Django 5 + ReportLab + Vercel); earlier static portfolio |
| **May 2025 – Jul 2025** | Target-Platform App & GStreamer Integration | `BodyCamera` (`TI AM62Ax`, C++17 app/daemon fixes, GStreamer `gstd` pipelines, JSON IPC sync, Yocto `bitbake` build docs — `9` commits) |
| **Aug 2025 – Dec 2025** | Defense Qt/C++ & Streaming | Started `MRNT/SRNT` (`mrnt-pop300`), `PTZ` ONVIF server (`ptz-camera`), `Sentinel` Qt6/GStreamer prototypes, `UNDER_WATER_360` H.265/TCP depth & LED app |
| **Jan 2026 – Jun 2026** | Optronics, Thermal ISP & Multi-Service Systems | `BMP-DNS` C++/QML HUD (`dev-mpise`), `polemountPTZ`, `BCCA-Updater` (`Python-Updater`), `BMIT_INSTALLER` packaging, `DEMO-GUNNER` AI/DDS/ZMQ integration, `NORTHTECH-AIcode`, `WEBRTC` MediaMTX POC, `ATTO` Unified Thermal Center (14-bit ISP) |
| **Jul 2026 – Sep 2026** | Cross-Platform Tooling, Web Matrix & Agentic AI | `THERMAL-CAMERA-BCCA` (Windows/Jetson), `MenuTrace` V1→V2 (`FastAPI` + `React 19` + `PyVISA`), `Responsive Switcher` (PySide6 + Chrome MV3), `Google Photos` V1, `STOCK-AI` (`21`-tool MCP server), `Sentinel` 32-ch `go2rtc` matrix, `PTZ` WebRTC WHEP recording, `GCS-APP` audit & `EventBus` refactor, 3D Portfolios |
| **Oct 2026 – Dec 2026 *(Current)*** | **Current Focus: Trail Camera (Python)** + Packaging, Diagnostics & Edge Integration | **Active:** `TRAIL-CAM` (**Python**, V9/V11 unification + Cython ARM64 pipeline + KMSDRM/GStreamer + QR crypto tool) · Also delivered: `Kafka` IMU/LRF producer & `ShmToRtsp`, `Google Photos` V2 (`FastAPI`/`TS`/`Docker`), `MRNT` static-launcher AppImage & kiosk lockdown, `SONY-CONTROLLER` DualSense WebHID SDK & `Gunner Sight v0`, `SSDR` & `CHECK-APP` (`175` total tests, `aarch64`/`x86_64`/Win), `CACTUS` Mirage+KCF POC |

---

## Deep-Dive Technical Documentation (Flagship & Active Projects)

Detailed code-level documentation of your **most-worked flagship project (`SRNT / MRNT`)**, your **current active project (`Trail Camera`)**, and your **key companion integration projects** — verified directly from source files, GStreamer pipelines, API clients, build scripts, and Git commits.

---

### Deep Dive 1 — ★ SRNT / MRNT: Dual-Sensor Ground Control Station (`C++17 + Qt 5/QML`, NVIDIA Jetson & Linux Consoles)

- **Canonical Repo / Snapshot:** `OLD/SRNT/MRNT_GIT/mrnt-pop300` (`20 / 23` commits by Manoj Pise) · Latest snapshot: `OLD/SRNT/16NOV2026/MRNT` · Kiosk scripts: `OLD/SRNT/scripts/`
- **Total Core Source:** ~`14,755` lines across C++17 / Qt 5 / QML *(excluding vendored `nlohmann/json.hpp`)*

#### Internal Architecture & Cross-Subsystem Flow

```mermaid
flowchart LR
    subgraph QML["QML Operator Interface (~10.8k lines)"]
        MAIN_QML["main.qml (5,913 L)"]
        SET_QML["settings.qml (2,444 L)"]
        REC_QML["RecordingsPage.qml (1,082 L)"]
        VIEWS["Day / Thermal / Combined / compass.qml"]
    end

    subgraph CORE["C++17 / Qt 5 Backend (main.cpp 407 L)"]
        VID["GStreamerVideoRTSP\n(QThread + QQuickImageProvider)"]
        REC["GStreamerRecorder\n(Async QThread MP4)"]
        CAM_C["CameraClient\n(QTcpSocket ACK Queue)"]
        AI_C["AiClient\n(QNetworkAccessManager)"]
        JOY["JoystickController\n(SDL2 HID + libcurl)"]
        CFG["ConfigManager\n(config/settings.json)"]
        AST["AssetsProvider\n(QFileSystemWatcher)"]
        PWR["PowerController & Updater"]
        SPL["SplashScreen (QRasterWindow)"]
    end

    subgraph EXT["Connected Subsystems (Jetson / Camera / AI)"]
        STREAMS["RTSP / UDP RTP / POSIX SHM\nDay & Thermal Feeds"]
        CAM_HW["Camera & LRF Controller\n(TCP :10080)"]
        AI_SRV["AI Tracking Server\n(HTTP REST)"]
        GIM["Gimbal Motion API\n(HTTP POST)"]
        HID["USB / HID Joystick"]
    end

    QML <--> CORE
    STREAMS --> VID
    STREAMS --> REC
    CAM_C <--> CAM_HW
    AI_C --> AI_SRV
    HID --> JOY --> GIM
    REC --> AST
```

#### Module-by-Module Code Map (`OLD/SRNT/16NOV2026/MRNT`)

| File / Module | Lines | Exact Responsibility |
|---|---|---|
| `src/main.cpp` | 407 | Custom GLib/Qt log filters, loads JSON config, registers `QQuickImageProvider` instances, spawns worker threads, shows `SplashScreen` |
| `src/media/GStreamerVideoRTSP.{h,cpp}` | 361 | Multi-source GStreamer ingest (`custom !`, `shmsrc`, `udpsrc`, `rtspsrc`) on dedicated `QThread` with auto-reconnect, pending-frame atomic gate (`m_framePending`), and `QImage` frame delivery to QML |
| `src/media/GStreamerRecorder.{h,cpp}` | 198 | Independent recording pipeline supporting Day, Thermal, Dual-stream, and SHM recording to timestamped `Recording-<prefix>-<ts>.mp4` files |
| `src/network/CameraClient.{h,cpp}` | 650 | Persistent `QTcpSocket` command queue (sequential write → ACK → next), auto-reloading `config/settings.json` / `preset/settings.json`, deduplicated 500 ms LRF polling |
| `src/network/AiClient.h` | 119 | `QNetworkAccessManager` HTTP POST client exposing `Q_INVOKABLE` methods directly to QML (2 s timeout) |
| `src/controllers/JoystickController.{h,cpp}` | 728 | SDL2 USB/HID joystick polling, deadzone filtering, freeze/disconnect watchdog, and gimbal motion POST calls via `libcurl` |
| `src/controllers/PowerController.{h,cpp}` | 145 | Local `systemctl reboot` and remote `systemctl poweroff` over SSH |
| `src/core/ConfigManager.{h,cpp}` | 670 | Manages `Camera_Zoom_Control`, `ai`, `camera`, `motion`, `speed_control`, and `streams` JSON configuration |
| `src/core/AssetsProvider.{h,cpp}` | 229 | `QFileSystemWatcher` + debounced MP4 gallery scanner guarded by recording state |
| `src/updater/Updater.{h,cpp}` | 287 | Local folder version-check, install, and cleanup driven by `version.txt` |
| `src/ui/SplashScreen.{h,cpp}` | 138 | Lightweight `QRasterWindow` startup splash (no `QtWidgets` overhead) |
| `src/ui/*.qml` | ~10,836 | `main.qml` (5,913), `settings.qml` (2,444), `RecordingsPage.qml` (1,082), `Day.qml` (413), `Thermal.qml` (413), `compass.qml` (386), `Combined.qml` (162), `AppState.qml` (9) |
| `executable.sh` & `packaging/launcher.c` | 1,323 | `1,111`-line build/bundle script + `212`-line static C self-extracting ELF launcher (`MRNT_BUNDLE_V1`), `MRNT.desktop`, `generate_assets.py` |
| `OLD/SRNT/scripts/*` | — | `mrnt-lock.service` (`NoNewPrivileges`, `PrivateTmp`, `ProtectSystem=full`), `lock_system.sh` (masks TTYs 2–6, disables GNOME shortcuts while keeping SSH), `unlock_system.sh` |

#### Verified GStreamer Pipelines Configured (`GStreamerVideoRTSP.cpp` & `GStreamerRecorder.cpp`)

- **Standard RTSP Live Ingest (low latency over TCP, single-buffer drop):**
  `rtspsrc location=<RTSP_URL> latency=50 drop-on-latency=true protocols=tcp ! rtph264depay ! h264parse ! avdec_h264 max-threads=4 ! videoconvert n-threads=2 ! video/x-raw,format=BGRx ! appsink name=mysink sync=false drop=true max-buffers=1`
- **UDP RTP/H.264 Live Ingest:**
  `udpsrc port=<PORT> caps="application/x-rtp, payload=96, encoding-name=H264" ! rtph264depay ! h264parse ! avdec_h264 max-threads=4 ! videoconvert n-threads=2 ! video/x-raw,format=BGRx ! appsink name=mysink sync=false drop=true max-buffers=1`
- **POSIX Shared Memory Live Ingest (`shm://` or `shmsrc`):**
  `shmsrc socket-path=<SOCKET_PATH> is-live=true do-timestamp=true ! rawvideoparse use-sink-caps=false width=640 height=480 format=bgrx ! videoconvert n-threads=2 ! video/x-raw,format=BGRx ! appsink name=mysink sync=false drop=true max-buffers=1`
- **Custom Pipeline Passthrough:** Any input containing `!` is executed directly (auto-appending `videoconvert ! appsink sync=false drop=true max-buffers=1` if no `appsink` is specified).
- **RTSP MP4 Recording (`GStreamerRecorder`):**
  `rtspsrc location=<RTSP_URL> latency=200 protocols=tcp ! rtph264depay ! h264parse ! avdec_h264 ! videoconvert ! x264enc tune=zerolatency bitrate=2000 speed-preset=superfast ! mp4mux ! filesink location="<OUT>.mp4"`
- **SHM MP4 Recording (`GStreamerRecorder`):** Checks socket file existence before launching `shmsrc is-live=true do-timestamp=true ! videoconvert ! x264enc tune=zerolatency bitrate=2000 speed-preset=superfast ! mp4mux ! filesink`.

#### Verified AI-Team REST Endpoints (`AiClient.h`) & Settings Schema (`config/settings.json`)

- **QML → C++ → AI Server HTTP POST calls:**
  - `POST <baseUrl>/tracking/{state}` (`setTrackingState`)
  - `POST <baseUrl>/tracking_mode/{mode}` (`setTrackingMode`)
  - `POST <baseUrl>/camera_mode/{mode}` (`setCameraMode`)
  - `POST <baseUrl>/zoom/{value}` (`setZoom`)
  - `POST <baseUrl>/motor_speed` with JSON body (`setMotorSpeed`)
  - `POST <baseUrl>/click` with JSON `{x, y}` body (`sendClick`)
- **Externalized `config/settings.json` sections:** `Camera_Zoom_Control` (optical/digital/combined zoom bounds), `ai` (`ip`, `port`, `shm_enabled`, `shm_socket_path`, `tracking_enabled`), `camera` (`ip`, `port`), `motion` (`ip`, `port`), `speed_control` (`min`/`default`/`max`), and `streams` (`ai`, `day`, `thermal`).

#### Manoj Pise's Feature Progression (20 Commits in `mrnt-pop300` + Post-Git Snapshots)

| Date | Verified Milestone / Commit Impact |
|---|---|
| **Aug 2025** (`a638ffd` → `ed8f0f9`) | Initial Qt 5.12 commit, added `GStreamerVideo` module, built **auto-reconnect on RTSP stream drop**, optimized stream border, tracking buttons, and iris controls |
| **Oct – Nov 2025** (`3834de0`, `d1c9ffc`) | Resolved UI/functional issues; added **Day, Thermal, and Dual-Stream recording on separate threads** with integrated playback gallery |
| **Dec 2025 – Jan 2026** (`5dee194` → `793a27a`) | Implemented **SDL2 joystick control handling**, preset zoom fixes, autofocus & zoom sync, tracking/detection controls, clean build/update structure (**Release `V26.012202`**) |
| **Apr 2026** (`eaf32ee`) | Added tracking toggle, implemented **ACK-queued TCP socket communication**, and added **fallback images on stream loss** |
| **Jun 2026** (`877d4e6`) | Added settings management, connectivity monitoring, focus-state fixes, UI improvements, and recording stability enhancements |
| **Aug – Nov 2026** (`c81c655` → `16NOV2026`) | Consolidated **MRNT** codebase; added `SplashScreen`, Docker Ubuntu 20.04 (`GLIBC ≤ 2.31`) AppImage + static C launcher (`executable.sh`), and `systemd` kiosk lockdown scripts |

#### Key Engineering Trade-Offs & Refactor Roadmap (`PTZ/03SEP2026/Controller` & `GCS-APP`)
- **Identified bottlenecks** documented in `GCS-APP/MRNT_ANALYSIS_AND_ROADMAP.md`: monolithic `main.qml` (5.9k lines), CPU-RAM `QImage` frame path via `QQuickImageProvider`, tight `libcurl` coupling inside `JoystickController`, hardcoded fallback IPs, and EOL Qt 5.12 target.
- **Concrete modular step built** in `OLD/PTZ/03SEP2026/Controller`: introduced `EventBus`, `IChannel` + `CommunicationFactory`, `ProtocolEngine`, `DynamicPanel.qml`, and `MissionModuleSelector.qml` to decouple UI from transport protocols.

---

### Deep Dive 2 — 🟢 Trail Camera (`TRAIL-CAM`): Production Python Camera UI & Cross-Compile Pipeline *(Current Active Project)*

- **Canonical Repo / Snapshot:** `OLD/TRAIL-CAM/FRONTEND/GIT/trail-camera-device-pygame` (branch `dev-mpise`, `v26.120403`, `13 / 425` commits by Manoj Pise) · Snapshot: `FRONTEND/04DEC2026/V1- storage manager /camera-gui` · Companion Web Tool: `FRONTEND/TEST-APP-USING-WEB`
- **Runtime Target:** **TI AM62x / AM62A (`aarch64` Linux)** running headless **Pygame 2.6.1 + SDL2 2.0.20 (`kmsdrm` over `/dev/dri/card0`, no X11/Wayland)** as `camera-gui.service` under `/opt/bmit/camera-gui`

#### Internal Architecture & Display / Video Handoff Flow

```mermaid
flowchart LR
    subgraph App["camera-gui Python Application (app.py, 1,518 L)"]
        LOOP["Main Event Loop\n(Input, Sleep/Backlight Timer, UI)"]
        STATE["main/app_state.py & header.py\n& bmit_updater.py"]
        PAGES["16 UI Pages\n(home, settings, wifi, scanner,\nimages, videos, info, dev_unlock...)"]
        SVCS["15 Services\n(database, encrypt, font_manager,\ntranslate, network_strength, wifi...)"]
    end

    subgraph HW["TI AM62x / AM62A Linux Interfaces"]
        DRM["/dev/dri/card0\nDRM Master Handoff (ioctl 0x641f / 0x641e)"]
        GST["GStreamer 1.0 VPU Playback\nv4l2h264dec / v4l2h265dec -> kmssink tidss"]
        BL["/sys/class/leds/backlight/brightness\n(Double-Buffer Pre-Render Sleep/Wake)"]
        DB["SQLite (trail.db) + 37 i18n JSONs\n+ SD/eMMC Storage"]
    end

    subgraph Companion["Tooling & Companion Web App"]
        CC["cross-compile.sh (1,004 L)\nDocker Cython ARM64 -> ./app + 33 .so"]
        WEB["TEST-APP-USING-WEB\nHTTPS QR Scanner (Web Crypto AES-256-CBC)"]
    end

    LOOP <--> PAGES
    PAGES <--> SVCS
    LOOP -- "DROP_MASTER -> Play -> SET_MASTER" --> DRM
    DRM <--> GST
    LOOP --> BL
    SVCS <--> DB
    CC -- "GVFS/SFTP Deploy + Restart" --> App
    PAGES -- "Encrypted Wi-Fi Pairing QR" --> WEB
```

#### Module-by-Module Code Map (`camera-gui/`)

| Area | Files & Exact Line Counts | Responsibility |
|---|---|---|
| **Core Entry & Shell** | `app.py` (1,518), `main/header.py` (349), `main/app_state.py` (155), `main/bmit_updater.py` (137), `widgets/select_widget.py` (265) | Main Pygame KMSDRM loop, display timeout/sleep state machine, DRM master handoff, GStreamer video playback, header status bar, Paramiko/Tkinter updater, custom list widget |
| **UI Pages (16 active + `nuitka.py`)** | `developer_options_page.py` (1,076), `scanner_page.py` (1,076), `home_page.py` (620), `dev_unlock_page.py` (528), `info_page.py` (452), `time_setting_page.py` (431), `diagnostics_page.py` (375), `settings_page.py` (339), `videos_page.py` (332), `wifi_page.py` (279), `images_page.py` (277), `login_page.py` (269), `change_pin_page.py` (247), `image_viewer_page.py` (245), `languages_page.py` (239), `connectivity_page.py` (155) | Complete device menu: live status/storage home, encrypted hotspot QR pairing, Wi-Fi/connectivity, media galleries/playback, diagnostics/info, time/NTP, 37-language picker, PIN login/change, developer options & PIN unlock |
| **Services (15)** | `network_strength_service.py` (819), `font_manager.py` (568), `database_service.py` (560), `translate_service.py` (201), `wifi_connection_service.py` (194), `toaster_service.py` (183), `encrypt_service.py` (135), `logger_service.py` (90), `app_settings_service.py` (51), `moonphase_service.py` (47), `utility_service.py` (37), `battery_status_service.py` (36), `temperature_service.py` (22), `device_config_service.py` (21), `path_utils.py` (8) | Cellular/network polling, **Pango/Cairo** Devanagari/Hinglish text shaping & caching, SQLite persistence (`trail.db`), i18n JSON loader (**37 locales**), Wi-Fi connection manager, **AES-256-CBC** + SHA-256 key derivation, toast notifications, logging, battery/temp/moonphase telemetry |
| **Build & Deploy** | `cross-compile.sh` (1,004) | Unified Docker ARM64 Cython/Nuitka builder & SFTP deployer (replaces 3 legacy scripts) |
| **Companion Web App** | `TEST-APP-USING-WEB/`: `app.js` (44 KB), `styles.css` (27 KB), `index.html` (18 KB), `crypto.js` (18 KB), `server.py` (7.8 KB), `start.sh` (7.7 KB), `qr-parser.js` (5.9 KB) | HTTPS QR scanner (`BarcodeDetector` + offline `jsQR`) + Web Crypto **AES-256-CBC** decryptor validating `WIFI:T:...;S:...;P:...;K:...;H:...;;` pairing codes; optional `cloudflared` tunnel + terminal QR |

#### Technical Deep Dive: DRM Master Handoff, GStreamer Playback & Flicker-Free Sleep/Wake (`app.py`)
- **Problem:** Running a headless Pygame KMSDRM UI and GStreamer hardware-decoded video simultaneously on `/dev/dri/card0` causes DRM master contention and frozen/corrupted display planes.
- **Solution Implemented:**
  1. Calls `fcntl.ioctl(fd, 0x641f)` (**`DRM_IOCTL_DROP_MASTER`**) to release display ownership from Pygame before playback.
  2. Launches GStreamer hardware decode using **`h264parse ! v4l2h264dec`** or **`h265parse ! v4l2h265dec`**, converting `NV12 → BGRx` into **`kmssink name=sink driver-name=tidss force-modesetting=false`**.
  3. Calls `fcntl.ioctl(fd, 0x641e)` (**`DRM_IOCTL_SET_MASTER`**) cleanly afterward so Pygame resumes drawing without mode-set flicker.
- **Flicker-Free Display Sleep/Wake & Premature Timeout Fix (`56a2643`):**
  - On sleep: cuts `/sys/class/leds/backlight/brightness` to `0` immediately, then pre-renders `login_page` onto **both double buffers** while dark.
  - On wake: confirms `login_page` is rendered on both hardware framebuffers **before** restoring backlight to `1` — eliminating stale-frame flashes.
  - Added elapsed-time verification (`elapsed < timeout_s - 0.5`) to ignore premature `DISPLAY_OFF_EVENT` triggers and dynamically re-arm when settings change.

#### Unified Docker ARM64 Cross-Compile Pipeline (`cross-compile.sh`, 1,004 lines)
- Consolidates 3 legacy scripts (`app-binary.sh`, `cross-compile-so.sh`, `final-so.sh`) into one Docker-cached builder (`camera-gui-arm64-builder:py312-bookworm`) with live progress bar.
- **Supported modes:** full build (standalone ARM64 `./app` ELF + **33 `.so` Cython modules**), single-file incremental `<file.py ...>`, `--binary`, `--so`, `--native-so` (on-device **Nuitka**), `--no-deploy` (local build/verify only), `--rebuild-image`, and `--restart` (`camera-gui.service` restart over GVFS/SFTP to `/opt/bmit/camera-gui`).

#### Manoj Pise's Complete Verified Commit History (13 Commits in `trail-camera-device-pygame`)

| Date | Commit(s) | Verified Change |
|---|---|---|
| **2026-03-26** | `ecff579`, `85138c9` | Updated diagnostics UI, settings page options, Hindi/English language updates, and hotspot refresh fix |
| **2026-08-07** | `ac99b65` | Integrated **KMSDRM** headless rendering backend |
| **2026-08-28 – 31** | `5be5083`, `ae2d6f2`, `e74e24c` | New build updates, documentation, and dependency packaging |
| **2026-10-27** | `19668a1` | **Unified separate `V9` and `V11` codebases** into a single repository structure |
| **2026-11-26** | `bd9bdea`, `a27c159` | Updated ARM64 build configuration |
| **2026-12-01** | `2e1d8d2`, `876ee5b` | **`v26.120103`:** Added `cross-compile.sh` (1,004 L), **`dev_unlock_page.py`** PIN unlock, **Hinglish (`hinglish.json`) + Pango Devanagari i18n**, `lang-fonts.json`, video/display fixes, and updated README |
| **2026-12-04** | `56a2643`, `b50c378` | Fixed **display timeout / backlight wake** logic in `app.py` + `settings_page.py`; fixed **SD/eMMC storage visibility** across `home_page.py` and `info_page.py` |

---

### Deep Dive 3 — Key Companion Integration Projects (Verified Commit & Protocol Trails)

| Project | Exact Verified Manoj Pise Progression / Technical Depth |
|---|---|
| **PTZ ONVIF Server & WebRTC Recorder** (`OLD/PTZ`, `7 / 12` commits) | `91942dc` (new UI, backend integration, IP settings, presets) → `d815312` (zoom slider, azimuth/elevation sync behavior) → `27c32de` (apply az/el on preset select, autofocus on start, state sync after refresh, duplicate-preset prevention) → `a29d92a` / `2384c59` (UI + patrol mode) → `30b8c6c` (**PTU-39** duplicate-topmost-preset bug fix) → `3eb5f0a` (Sep 2026: **patrol mode, WebRTC WHEP record/stop/capture + `ffmpeg.wasm`**). Connects 13 Spyne SOAP 1.2 ONVIF services, SocketCAN/CANopen (`main_mcan0` @ 1 Mbps), TCP `:10080`, and browser Gamepad API. |
| **BMP-DNS Armored Vehicle Sight HUD** (`OLD/BMP_DNS`, `15 / 36` commits on `dev-mpise`) | `430cf9d` / `6ef69ce` (independent C++/QML branch init & refactor) → `d484fdb` (detailed info/BITE page, removed static values) → `3253183` (**Logger module** + **`resize.qml`**) → `6d2b0e6` / `68be013` / `a0c2fe9` (Figma compass, roll/pitch, brightness/contrast gauges, BITE mode) → `2af1d94` / `1b0693b` (record/stab icons + dummy WebSocket test server) → `4e6284c` / `598d8b0` (Oct 2026: **Auto NUC**, **Fusion Calibration**, brightness fixes, interactive `dummy_server.py`). Pure **`QWebSocket`** integration with the camera/embedded team's backend. |
| **Body-Worn Camera** (`OLD/BodyCamera`, `9 / 57` commits on `dev-manoj`) | `fb745d0` (removed stray `'Q'` breaking video pipeline) → `9e9824e` (video pipeline read-failure guard) → `c01284e` (`switch-case` replacing `if-else` to reduce capture/LED/sound delay) → `e95eb49` (cached per-instance file ops to **eliminate race conditions**) → `c2ddb94` (lookup mapping + static variables to prevent redundant calls) → `385166b` (`yocto_build.md` documentation) → `d2f2fb7` (`writeUiStateFile()` JSON IPC sync for `togglePower`) → `ebf1411` (video pipeline, toggle, image capture & UI state fixes). |
| **Gunner Main Sight & DualSense SDK** (`OLD/SONY-CONTROLLER` + `OLD/DEMO-GUNNER`) | **3 layers connected cleanly:** (1) **`sony.js` v2.5 + `23NOV2026/V0/GCS`** Three.js/WebHID DualSense SDK (8 local commits in `19NOV2026`, customizable button-to-API maps, 50 ms throttle, mock test bench `dummy/`); (2) **`Gunner_sight` v0** FastAPI/WebSocket/ZeroMQ server (`:8090`) exposing gimbal, PID, tracking, fusion, enhance/EIS, thermal, and LRF APIs; (3) **`DEMO-GUNNER`** C++17 multi-service bus (`ccc_master` CycloneDDS ↔ 8 ZMQ IPC buses, STM32 binary UDP `0x474d`, FPGA POSIX UART, 32-bit layered error bitfield, `1` commit by Manoj updating AI logic + standalone CycloneDDS Qt5 UI). |
| **SSDR + CHECK-APP** (`OLD/SSDR/08DEC2026/V0`) | **`SSDR` (`aarch64` 37 MB AppImage):** dual-UART `QThread` workers (`COM1`/`COM2`), HEX/ASCII/MSG presets, **`256 × 64 KB` fixed ring buffer** (`RLock`+`Condition`, explicit `BufferOverflowError`), FSM (`IDLE→READY→RECORDING→STOPPING→ERROR`), sysfs GPIO HAL, disk watchdog, **`108` `pytest` functions**. **`CHECK-APP` (`x86_64` 61 MB AppImage + Windows `.exe`, Py 3.6.9+):** 6-page QML dashboard, agentless Paramiko SSH (`/proc`/`/sys`/`df`/`ip`), bidirectional ICMP ping, rolling CPU charts, offline `DummySimulator`, **`67` `pytest` functions**. |
| **Kafka + ShmToRtsp** (`OLD/KAFKA`) | `kafka_Controller_producer.py` (1,063 L): decoupled 20 Hz HTTP `/get_imu` poller + 10 Hz TCP LRF client + optional Pygame jog → `confluent-kafka` (`lz4`, `sensor.intercept.data`) + `dummy.py` simulator + `Flask-SocketIO` web panel (`:5050`) + `systemd`. `shm_to_rtsp.py` (1,109 L): **ITU-T H.264/H.265 SPS Exp-Golomb bitstream parser** auto-selecting zero-CPU RTP passthrough vs `x264enc zerolatency` over `GstRtspServer` (`:8555/live`). |
| **Sentinel 32-Ch Matrix** (`OLD/Sentinal/17SEP2026`) | Dockerized `go2rtc` v1.9.14 + Express 5 proxy + vanilla JS matrix supporting **32 RTSP channels** (`1×1`–`6×6` & `1+7` Guard layouts, digital PTZ, watermarked snapshots, browser recording, Auto-Patrol, port-554 health sweep) + companion PySide6 desktop matrix client + earlier Qt6/GStreamer `vaapih264dec` double-buffered prototypes. |
| **ATTO Unified Thermal Center** (`OLD/3-stream-application`) | Consolidated `ATTO640` (`640×480` 14-bit ISP: YUYV unpack, bad-pixel fix, flat-field gain, shutter `.bin` NUC, AGC, CLAHE, Inferno, 4-writer MP4), `ATTO1280` (`1280×1024` 2-point NUC, row-avg plot), and `ATTO640-FPGA` (V4L2 + UART 9600-baud shutter calibration) into a single 3-tab PySide6/QML suite (`100%` Manoj commits across all 3 repos). |
| **MenuTrace** (`OLD/MANUTRACE/28OCT2026/V0`) | Migrated V1 (Express + React) → V2 (**FastAPI 0.115** + SQLAlchemy 2.0 + Alembic + **React 19.2** + Vite + **Tailwind CSS 3.4**). **80 `@router.` decorators** across 9 routers, JWT RBAC (`Admin`/`Manager`/`Engineer`), 15 pages incl. `html5-qrcode` live scanning, `OpenPyXL` Excel reports, `API_DOC.docx`, PyVISA/SCPI Keithley SMU bridge, Dockerized `cloudflared` tunnels + `mTrace.service`. |

---

## Project Catalog

Ownership badges distinguish personal projects, primary-author company work, shared team repositories, and reference/third-party code:
- **Personal** — Solo project owned by Manoj Pise
- **Primary Author (Company)** — Majority/lead commits in company repository
- **Contributor (Team Repo)** — Verified targeted commits inside a shared multi-developer repo
- **Snapshot / No Git** — Local dated snapshot(s); ownership noted explicitly

---

### A. Defense, Surveillance & Optronics Platforms

#### 1. ★ MRNT / SRNT — Multi-Sensor Ground Control Station (`MRNT` / `SRNT`) — *Flagship / Most-Worked Project*
- **Workspace Paths:** `OLD/SRNT` (`MRNT_GIT/mrnt-pop300`, `16NOV2026/MRNT`, `scripts/`) · `OLD/GCS-APP` (roadmap + PySide6 PoC) · `OLD/PTZ/03SEP2026/Controller` (modular refactor)
- **Attribution:** **Primary Author / Flagship Project (Company)** — `20 / 23` commits on `mrnt-pop300` (with Kalpesh Barve `2`, Ramkrushna Maheshwar `1`)
- **Date Range:** Aug 2025 – Nov 2026 *(Git: `2025-08-05` – `2026-08-10`; snapshots through `2026-11-16`)*
- **Target Platforms:** **NVIDIA Jetson** *(primary runtime platform per developer context)* & Linux `x86_64` operator consoles *(AppImage / self-extracting ELF packaging scripts target Ubuntu 20.04+ `x86_64`)*
- **Stack & Protocols:** C++17, Qt 5 (5.12/5.15, migrated from Qt 6), QML (~10.8k lines), CMake, GStreamer 1.0, SDL2, `libcurl`, optional `libVLC`, `nlohmann::json`, RTSP/TCP, SHM (`shmsrc`), UDP RTP/H.264, TCP command queue (`10080`), HTTP REST, SSH
- **Key Features (~14,755 lines of C++/QML src excl. `json.hpp`):**
  - Multi-source low-latency video pipeline (`GStreamerVideoRTSP`) handling RTSP, shared memory, and UDP H.264 into `QQuickImageProvider`, plus multi-threaded async MP4 recording (`GStreamerRecorder`, `x264enc zerolatency`).
  - Persistent `QTcpSocket` command queue (`CameraClient`) with ACK sequencing and deduplicated 500 ms LRF polling, paired with `AiClient` HTTP control (`/tracking/*`, `/tracking_mode/*`, `/camera_mode/*`, `/zoom/*`, `/motor_speed`).
  - SDL2 USB/HID joystick controller (`JoystickController`) with deadzone, freeze/disconnect watchdog, and gimbal velocity POSTs; `ConfigManager`, `AssetsProvider` (`QFileSystemWatcher`), `PowerController`, local `Updater`, and lightweight `QRasterWindow` `SplashScreen`.
  - **Kiosk Packaging & Deployment:** Custom statically-linked C self-extracting launcher (`launcher.c`, `MRNT_BUNDLE_V1`), Docker Focal builder (`GLIBC ≤ 2.31`), `AppImage` (`119 MB`) / self-contained ELF (`122 MB`), and `systemd` kiosk lockdown (`mrnt-lock.service`, TTY masking, GNOME lockdown while preserving SSH).
  - **Follow-on Refactor (`PTZ/03SEP2026/Controller` & `GCS-APP`):** Introduced `EventBus`, `IChannel` / `CommunicationFactory`, and `ProtocolEngine` abstractions alongside an architectural audit (`MRNT_ANALYSIS_AND_ROADMAP.md`) evaluating migration to a Qt 6 plugin architecture with zero-copy GPU video and STANAG 4586/4609 / MAVLink v2 readiness.
- **Resume Bullets:**
  - *Led development (20/23 commits) of **MRNT/SRNT**, a C++17 / Qt 5 / QML dual-sensor (Day/Thermal) Ground Control Station (~14.7k LoC) integrating GStreamer RTSP/SHM/UDP decoding, multi-threaded MP4 recording, SDL2 HID joystick control, LRF polling, and AI tracking REST APIs.*
  - *Built self-contained Linux deployment pipelines using a static C launcher, Docker Ubuntu 20.04 builder (`GLIBC ≤ 2.31`), AppImage packaging, and `systemd` kiosk lockdown scripts for field operator consoles.*
  - *Authored an architectural audit and modular C++ prototype (`EventBus`, `IChannel`, `ProtocolEngine`) to decouple monolithic QML/transport layers toward a Qt 6 plugin-based GCS.*

#### 2. PTZ Camera ONVIF Server, CANopen Controller & WebRTC Recorder (`PTZ` / `polemountPTZ`)
- **Workspace Paths:** `OLD/PTZ/PTZ_GIT/ptz-camera` (`16SEP2026/V1`) · `OLD/polemountPTZ` (Feb 2026 pole-mount predecessor)
- **Attribution:** **Primary Author (Company)** — `7 / 12` commits on `ptz-camera` (with Kalpesh Barve `4`, Ramkrushna Maheshwar `1`)
- **Date Range:** Aug 2025 – Sep 2026 *(tags `26.012701`, `26.022301`, `v26.022302`; latest commit `2026-09-17`)*
- **Stack & Protocols:** Python 3, Flask 3.0.2, Spyne 2.14.0 (SOAP 1.2), WS-Discovery 2.0, `valkka-onvif`, `onvif-zeep`, `python-can` (SocketCAN / CiA 402 CANopen @ 1 Mbps), TCP (`10080`), WebRTC WHEP (MediaMTX), Gamepad API, `ffmpeg.wasm`, Paramiko
- **Key Features:**
  - Full ONVIF SOAP 1.2 server covering 13 services (`device`, `deviceio`, `analytics`, `media`, `media2`, `event`, `subscription_manager`, `imaging`, `recording`, `replay`, `search`, `receiver`, `ptz`) with WS-Discovery and camera-profile dispatch (`BMITPTZ`, `HELMET`, `RUGGED`, `BODY`, `DUMMY`).
  - SocketCAN / CANopen CiA 402 SDO motor driver (`main_mcan0` @ 1 Mbps) commanding yaw/pitch servo nodes (controlword, target position/velocity/accel/decel, encoder feedback) plus direct TCP zoom/focus/iris/thermal ISP commands.
  - Browser control center (`script.js` 3.4k lines, `record.js` 775 lines, `joystick.js`, `keyboard.js`) featuring preset CRUD, patrol mode, IP configuration, Gamepad/keyboard driving, and zero-lag pre-connected dual-stream WebRTC WHEP recording with `ffmpeg.wasm` MP4 remux fallback.
- **Note:** `OLD/PTZ/*/sathiya/camera-app-webui` is a separate colleague repo (Sathiya Narayanan) and is **not** claimed here.
- **Resume Bullets:**
  - *Developed and maintained the **PTZ Camera ONVIF Server & Web Control Center** (7/12 commits), implementing 13 Spyne SOAP 1.2 ONVIF services, WS-Discovery, SocketCAN/CANopen CiA 402 servo control (1 Mbps), and direct TCP optics/thermal ISP control.*
  - *Added browser-based dual-stream WebRTC WHEP live viewing and recording with `ffmpeg.wasm` MP4 remuxing, Gamepad API joystick driving, preset management, and patrol routines.*

#### 3. BMP-DNS Armored Vehicle Sight UI (`BMP_DNS`)
- **Workspace Paths:** `OLD/BMP_DNS/BMP_DNS_GIT/bmp_sight` (branch `dev-mpise`) · `OLD/BMP_DNS/22OCT2026/UI`
- **Attribution:** **Branch Author (Company)** — `15 / 36` commits (all 15 on `dev-mpise` C++/QML UI; `main` Python/YOLO backend is authored by `pchordiya` / Pratik Chordiya, `21` commits)
- **Date Range:** Jan 2026 – Oct 2026 *(evolved from `NOV-25` prototypes; latest commit `2026-10-28`)*
- **Stack & Protocols:** C++17, Qt 5.15 (`QML`, `Quick`, `WebSockets`, `X11Extras`), CMake, Python `asyncio` / `websockets` (mock telemetry server)
- **Key Features (~3,522 lines across `dev-mpise`):**
  - Single-instance `QWebSocket` telemetry/command client (`camera_client.cpp`) with throttled auto-reconnect, state-change deduplication logging, and real-time front/rear Day, Thermal, Fusion, and Split-View state sync.
  - Figma-matched tactical HUD (`resize.qml`, ~1,979 lines) with 1×–4× zoom, yaw/pitch/roll compass indicators, brightness/contrast gauges, Auto NUC, Fusion Calibration, stabilization, and recording controls.
  - BITE / Diagnostics dashboard (`info.qml`, 585 lines) displaying CPU/GPU/RAM/disk usage, camera/fusion/split runtime accumulators, total power-on time, and hardware serial/availability flags; thread-safe rotating file logger (15-day retention) + interactive terminal WebSocket mock server (`dummy_server.py`).
- **Resume Bullets:**
  - *Engineered the **BMP-DNS Dual-Camera Sight HUD** (15/36 commits on `dev-mpise`) in C++17 / Qt 5.15 / QML (~3.5k LoC), connecting via auto-reconnecting `QWebSocket` telemetry to manage front/rear Day, Thermal, Fusion, Split-View, Auto NUC, and Fusion Calibration modes.*
  - *Built the BITE diagnostics dashboard (`info.qml`), thread-safe rotating file logger, and Python `asyncio` WebSocket mock telemetry server for standalone UI validation.*

#### 4. Sentinel Multi-Camera Tactical Video Matrix (`Sentinal` → `Sentinel`)
- **Workspace Paths:** `OLD/Sentinal/17SEP2026` (Web + Desktop Matrix) · `OLD/Sentinal/oct-27/Sentinal` (Qt6/C++/GStreamer prototypes)
- **Attribution:** **Snapshot / No Git** (custom integration & UI wrapping vendored `go2rtc` v1.9.14 / `VideoRTC` v1.6.0)
- **Date Range:** Oct 2025 – Sep 2026
- **Stack & Protocols:**
  - *Web Matrix (`17SEP2026`):* `go2rtc` v1.9.14, Node.js 18, Express 5.2, `http-proxy-middleware`, WebRTC / MSE / WebSocket, Docker Compose (`network_mode: host`), HTML/CSS/JS, `MediaRecorder`
  - *Desktop Matrix (`cbi_surveillance_app.py`):* Python 3, PySide6, OpenCV / FFmpeg (CPU software-rendered fallback)
  - *Earlier Qt6 Native Prototypes (`oct-27`):* C++17, Qt 6.2+/QML, CMake, GStreamer 1.0 (`vaapih264dec` hardware decode, double-buffered `DecodeWorker`)
- **Key Features:**
  - Supports **32 configured RTSP channels** across `1×1`, `2×2`, `3×3`, `4×4`, `6×6`, and `1+7` Guard layouts with zero-transcode H.264 RTSP → WebRTC streaming (main/sub-stream switching).
  - Features digital PTZ (1×–5× zoom/pan), forensic watermarked snapshots, browser recording, Auto-Patrol tours, alert overlay, night-vision/CRT filters, port-554 camera health sweep, sector metadata editor, and a companion PySide6 desktop matrix app.
- **Resume Bullets:**
  - *Built **Sentinel**, a 32-channel real-time RTSP-to-WebRTC tactical surveillance matrix using Dockerized `go2rtc`, Express 5, vanilla JS, and a companion PySide6 desktop client, offering `1×1`–`6×6` & Guard layouts, digital PTZ, local recording, Auto-Patrol tours, and automated TCP health scanning.*
  - *Implemented earlier native C++17 / Qt 6 / GStreamer multi-stream prototypes featuring Intel `vaapih264dec` hardware decoding and mutex-protected double-buffered `QThread` rendering.*

#### 5. Gunner Main Sight (`GMS`) — DualSense 3D Controller Bridge & AI Backend (`SONY-CONTROLLER` & `DEMO-GUNNER`)
- **Workspace Paths:** `OLD/SONY-CONTROLLER/{19NOV2026,20NOV2026,23NOV2026,new/GUNNER-SIGHT-V0,sony.js,dummy}` · `OLD/DEMO-GUNNER` (`GUNNER-GIT/gunner-sight`, `18-may-2026`, `2-jun-2026/QML-UI`, `14-may-2026/TRACKING_PTU`)
- **Attribution:**
  - `SONY-CONTROLLER/19NOV2026` local WebHID fork: **Personal / Company** (`8/8` commits by Manoj Pise on `2026-11-19`)
  - `sony.js`, `dummy/`, `20NOV2026`–`23NOV2026/V0/GCS` GMS DualSense SDK: **Custom integration** (snapshot / no git)
  - `DEMO-GUNNER/gunner-sight`: **Contributor (Team Repo)** — `1` verified commit (`update ai logic`, `2026-05-18` in `18-may-2026` checkout; core team repo authored by Shreya, Vaishnavi Desai, Kalpesh Barve)
  - *Note:* Top-level `SONY-CONTROLLER/` 3D Controller Studio assets/leaderboard derive from upstream/attributed models (`Taohid Animation` CC BY 4.0, `Three.js` 0.180); `Gunner_sight` integrates vendored `BoT-SORT` and `FastReID`.
- **Date Range:** May 2026 – Nov 2026
- **Stack & Protocols:**
  - *DualSense / GMS SDK:* Vanilla ES Modules, WebHID, Gamepad API, Three.js, Shadow DOM, `localStorage`, HTTP REST + WebSocket (`:8090`)
  - *Gunner Sight AI Backend (`23NOV2026/V0/Gunner_sight`):* Python 3, FastAPI, WebSocket, MJPEG, ZeroMQ, TCP, TensorRT (FP16 & DLA), OpenCV, `systemd` (with `SUTrack` RGB-T, `BoT-SORT`, `FastReID`, `RAFT` optical flow, `Gyro EIS`, Dehaze, homography RGB-T fusion)
  - *C++ Microservices (`DEMO-GUNNER`):* C++17, Qt 5 / QML, ZeroMQ IPC, Eclipse CycloneDDS (`GMS_Command` IDL), POSIX UART (FPGA), binary UDP (`0x474d` STM32), 32-bit error bitfield
- **Key Features:**
  - Built drop-in `sony.js` (v2.5) and GCS 3D DualSense Controller SDK (`controller-config.json` v2.8.0, `app.js`) with analog proportional gimbal control, manual target-box steering, customizable API button mapping, JSON import/export, 50 ms command throttling, WebSocket telemetry terminal, and a full mock bench (`dummy/`).
  - Stripped and customized the Three.js WebHID DualSense viewer (8 commits) with live input display, camera presets, customizable lightbar LED, and hardware mic-mute amber LED sync.
  - Integrated and deployed the **Gunner Sight v0** FastAPI/WebSocket/ZeroMQ server (`:8090`) exposing gimbal, PID, stabilization, tracking lock/unlock, fusion shift/save, image enhancement (dehaze/derain/EIS), thermal palette/focus/LRF, and recording APIs backed by calibrated TensorRT engines.
  - Contributed AI logic integration to the multi-process **Gunner Sight** C++17 / CycloneDDS / ZeroMQ platform (8 executables: `ccc_master`, `camera_service`, `gimbal_service`, `ai_service`, `qml_ui`, etc.) and worked with the standalone CycloneDDS Qt5 UI (`2-jun-2026/QML-UI`).
- **Resume Bullets:**
  - *Engineered a browser-based **Sony DualSense / Gamepad GMS Tactical Controller Bridge** (`sony.js`, Three.js + WebHID SDK, mock test bench) providing proportional analog gimbal control, target-box steering, configurable HTTP/WebSocket command mappings, and live hardware lightbar/LED sync.*
  - *Contributed AI integration to the **Gunner Main Sight** platform spanning a C++17 / Qt 5 / ZeroMQ / CycloneDDS multi-service backend and a Jetson FastAPI/WebSocket tracking stack (`SUTrack` RGB-T, `BoT-SORT`, `FastReID` DLA, `RAFT` optical flow, and RGB-T homography fusion).*

#### 6. Underwater 360° Camera Stream, Recorder & LED/Depth Control (`UNDER_WATER_360`)
- **Workspace Path:** `OLD/UNDER_WATER_360/final3/stream_final_nov11/stream` *(and earlier `nov-3/ledController`)*
- **Attribution:** **Snapshot / No Git** (custom C++/Qt6/QML app evolved from `Sentinal`'s `GStreamerVideoSimple` module)
- **Date Range:** Oct 2025 – Jan 2026
- **Stack & Protocols:** C++17, Qt 6.2+ (`Qml`, `Quick`, `OpenGL`, `Network`, `SerialPort`), CMake, GStreamer 1.0, RTSP/TCP H.265, `QTcpSocket`
- **Key Features:**
  - Live RTSP/TCP H.265 decode (`avdec_h265` → `appsink`), PNG snapshot capture, and parallel `QThread` H.265-to-H.264 MP4 recording (`x264enc zerolatency`).
  - TCP-based PWM LED dimmer (`0–100%`) and continuous live depth sensor telemetry display *(note: legacy class is named `SerialHandler` but uses `QTcpSocket`)*.

#### 7. ATE — Automated Test Equipment Platform (`RUNNING/ATE`) *(Team Reference)*
- **Workspace Path:** `RUNNING/ATE/GIT/ate-boards` · `RUNNING/ATE/DATA/ate-boards-pragati-ui`
- **Attribution:** **Team / Company Project — Note on Local Clone:** `0` commits authored by Manoj Pise in this local clone (41 commits total: Pragati Ghiware `36`, Suraj Hirugade `3`, Neil Sancheti `1`, `kbarve` `1`), though a remote branch `origin/dev-mpise` exists. Verify your specific contributions before listing on your resume.
- **Date Range:** Mar 2026 – Dec 2026 *(legacy C# predecessors `cpb-v1.2` & `VPE_board`: Mar 2024 – Nov 2026)*
- **Stack & Protocols:** C++17, Qt 6 (≥ 6.8, 6.9.3 MinGW 64-bit, Ninja, CMake), QML (`1920×1080`, Figma design tokens), PostgreSQL (`QPSQL`, 29-table auto-created schema), FTDI (`libftd2xx`), Ballard MIL-STD-1553 (`libbti155364`), TCP/Serial/Ethernet packet protocol (`0x7E`/`0x7D`), HTML→PDF/CSV reporting
- **Key Platform Scope:** Unified Qt 6 replacement for legacy C# WinForms **CPB 1.2** (Zynq PS/PL + Virtex UltraScale+ VUP) and **VPE** board test GUIs (Health Check, HS/LS ADC, MIL-1553 A/B, DDR/NOR/URAM/BRAM memory, UART/DDC/Ethernet loopback, temperature, RBAC, audit trails). Note: `ate-boards-pragati-ui` is an un-versioned integration sandbox containing `ATE_Combined_Platform_Documentation.md` plus some empty 0-byte scaffold files.

---

### B. Embedded Camera & Edge AI Systems

#### 8. ATTO Unified Thermal Camera Control Center (`3-stream-application`)
- **Workspace Paths:** `OLD/3-stream-application/18-JUNE-2026` · `GIT/atto640` · `GIT-640FPGA/atto640-fpga` · `GIT-1280/atto1280`
- **Attribution:** **Personal / Primary Author** — `100%` of commits across all 3 repos (`atto640`: `3`, `atto640-fpga`: `2`, `atto1280`: `2`)
- **Date Range:** Jun 2026 *(2026-06-08 – 2026-06-18)*
- **Stack & Protocols:** Python 3.8–3.12, PySide6 (6.4–6.7), Qt Quick/QML, `QThread`, `QQuickImageProvider`, OpenCV, NumPy, `pyserial`, USB V4L2 (`YUYV`/`YVYU` 14-bit), UART TTL / RS-232 (9600 baud)
- **Key Features:**
  - Consolidated 3 standalone Lynred thermal camera apps into one 3-tab dark/light QML dashboard (`AppCoordinator`):
    - **ATTO640 (`640×480`, 14-bit Y16):** Full real-time ISP pipeline — YUYV unpacking, bad-pixel neighborhood correction, flat-field gain map, indoor/outdoor internal & external shutter `.bin` NUC, exponential-smoothing AGC, CLAHE, `COLORMAP_INFERNO` false color, and 4-stream simultaneous MP4 recording.
    - **ATTO1280 (`1280×1024`):** V4L2 resolution auto-scanner, 2-point office/field NUC, live row-average plot, NUC/CLAHE channels, shutter lock dialog, thread-safe MP4 recording.
    - **ATTO640-FPGA:** Live V4L2 feed, UART TTL single-byte shutter calibration commands (`i`/`e`/`d`/`o`/`c`), MP4 recording.
  - Packaged with PyInstaller `--onefile` (`LynredCamera.spec`) and Linux `x86_64` AppImage script (`build_appimage.sh`). *(Also contains standalone Wi-Fi AP helper `hotspot/setup_hotspot.sh`.)*
- **Resume Bullets:**
  - *Built **ATTO Unified Thermal Center**, a PySide6 / QML desktop suite consolidating three Lynred thermal sensors (`ATTO640`, `ATTO1280`, `ATTO640-FPGA`) with a real-time 14-bit ISP pipeline (bad-pixel replacement, 2-point/shutter NUC, flat-field gain, AGC, CLAHE, Inferno colormap), UART shutter calibration, 4-writer MP4 recording, and AppImage/PyInstaller packaging.*

#### 9. 🟢 Trail Camera UI & QR Crypto Inspector (`TRAIL-CAM`) — *Current Active Project (Python)*
- **Workspace Paths:** `OLD/TRAIL-CAM/FRONTEND/GIT/trail-camera-device-pygame` (branch `dev-mpise`, `v26.120403`) · `FRONTEND/04DEC2026/V1- storage manager /camera-gui` · `FRONTEND/TEST-APP-USING-WEB`
- **Attribution:** **Current Active Project — Contributor (Team Repo)** — `13 / 425` commits on `trail-camera-device-pygame` (team leads: Ganesh Chaudhari `256`, Sumeet Gupta `71`, Minahaj Momin `63`, Kalpesh Barve `21`); `TEST-APP-USING-WEB` is a companion standalone utility
- **Date Range:** Mar 2026 – **Present (Dec 2026)** *(repo history `2025-05-14` – `2026-12-04`)*
- **Stack & Protocols:** Python 3.12, Pygame 2.6.1, SDL2 2.0.20 (`kmsdrm` direct `/dev/dri/card0`, no X11/Wayland), GStreamer 1.0 (`v4l2h264dec`/`v4l2h265dec`, `kmssink tidss`), Linux DRM master ioctl handoff, SQLite 3, Pango/Cairo, 37 i18n JSON locales, AES-256-CBC, Cython + `aarch64-linux-gnu-gcc` Docker cross-compiler, `systemd`; Web tool: Python HTTPS, vanilla JS, `BarcodeDetector` / `jsQR`, Web Crypto API, `cloudflared`
- **Verified Contributions (Manoj Pise — 13 commits):**
  - Integrated direct **KMS/DRM** rendering (`SDL_VIDEODRIVER=kmsdrm`) with dynamic `DRM_IOCTL_DROP_MASTER` / `SET_MASTER` handoff to GStreamer `kmssink` for TI AM62x/AM62A playback.
  - Unified separate `V9` and `V11` builds into one codebase (`2026-10-27`) and built a Docker-based **Cython ARM64 cross-compile & SFTP deploy pipeline** (`cross-compile.sh`, compiling `app.py` → ELF binary + 33 `.so` modules).
  - Implemented `dev_unlock_page.py` PIN unlock, Hinglish + Pango Devanagari text shaping, hotspot refresh, diagnostics updates, display timeout fix, and SD/eMMC storage visibility (`2026-12-04`).
  - Built companion **`TEST-APP-USING-WEB`** mobile-friendly HTTPS QR scanner using Web Crypto AES-256-CBC (matching device `encrypt_service.py`) to decrypt/inspect Wi-Fi hotspot pairing payloads.
- **Resume Bullets:**
  - *Contributed 13 commits to an embedded **TI AM62x/AM62A ARM64 Trail Camera UI** (Pygame/SDL2 KMSDRM, GStreamer VPU decode): implemented dynamic DRM master handoff for flicker-free video playback, unified V9/V11 codebases, built a Docker Cython ARM64 cross-compilation + SFTP deploy pipeline (33 `.so` modules), and added Pango/Cairo Devanagari i18n, dev PIN unlock, and SD/eMMC storage management.*
  - *Created a companion HTTPS QR payload inspector (Web Crypto AES-256-CBC, `BarcodeDetector`/`jsQR`, `cloudflared`) to validate encrypted camera-hotspot pairing QR codes.*

#### 10. Body-Worn Camera Daemon & Embedded Yocto Qt/QML App (`BodyCamera`)
- **Workspace Paths:** `OLD/BodyCamera/Final_BWC/bwc_cpp` (branch `dev-manoj`) · `OLD/BodyCamera/Yocto/bwc_cpp` (`master`)
- **Attribution:** **Contributor (Team Repo)** — `9 / 57` commits on `bwc_cpp` (with Ankit Pandey `31`, Mayur Dongre `12`, `ajkumar` `4`, Siddhant Sahare `1`); `QTAPP/` builds on TI's `edgeai-gui-app` base (2023 MIT/TI license)
- **Date Range:** May 2025 – Jul 2025 *(repo history `2024-12-11` – `2025-07-01`)*
- **Stack & Protocols:** C++17, TI AM62Ax (`aarch64`, Processor SDK Linux 09.01.00, Yocto/Arago, `bitbake`, `.ipk`, `linuxfb`), GStreamer 1.0 (`gstd`, `tiovxisp`, `v4l2h264enc`, custom `prerecordsink`, `kmssink`), `v4l2loopback`, `libgpiod`, I2C GPIO expander sysfs, `linux/input.h`, Qt/QML (`qmake`, SQLite), `nlohmann/json`
- **Verified Contributions (Manoj Pise — 9 commits):**
  - Refactored the C++17 hardware event loop (`main.cpp`) replacing `if-else` chains with mapping/`switch-case` and static caching to reduce capture, LED, and audio-alert latency.
  - Implemented `writeUiStateFile()` JSON IPC sync (`togglePower` / UI state), cached per-instance file operations to eliminate race conditions, fixed GStreamer video pipeline stop/failure handling and image capture, updated `gpio_new.{cpp,h}`, and authored `yocto_build.md` + `body_build_process.readme.md`.
- **Resume Bullets:**
  - *Contributed embedded C++17 / GStreamer / Yocto fixes (9/57 commits) to a **TI AM62Ax Body-Worn Camera**: refactored hardware button/LED/audio event loops with static caching to reduce response latency, eliminated JSON IPC race conditions, fixed `gstd` recording pipeline edge cases, and documented the full Yocto `bitbake` build process.*

#### 11. Thermal Camera BCCA Cross-Platform Viewer (`THERMAL-CAMERA-BCCA`)
- **Workspace Paths:** `OLD/THERMAL-CAMERA-BCCA/THERMAL-GIT/desktop-pyside` (branch `THERMAL-CAMERA-BCCA-mpise`) · `17JUL2026/THERMAL-BCCA` · `9-JUL-2026/THERMAL-BCCA` (includes `pytest` tests)
- **Attribution:** **Branch Author (Company)** — `5` commits by Manoj Pise on `THERMAL-CAMERA-BCCA-mpise` (`2026-03-23` updater/README, `2026-07-09`–`2026-07-17` Thermal BCCA app) inside shared `camera-apps/desktop-pyside` repo (1,881 total repo commits across unrelated desktop team apps)
- **Date Range:** Jul 2026
- **Stack & Protocols:** Python 3, PySide6 `6.11.1`, QML (`QQuickPaintedItem` FBO), GStreamer 1.0 CLI (`udpsrc` RTP/H.264, auto-detected NVIDIA Jetson `nvv4l2decoder` vs `avdec_h264`), TCP (`10080`), `pytest`, PyInstaller + PowerShell (`exe.ps1`)
- **Key Features:** Cross-platform Windows (`.exe` `--onefile --noconsole --splash`), Ubuntu Linux, and NVIDIA Jetson thermal viewer with auto-reconnecting TCP control client (`STATUS`, `SET FPS`, `SET BITRATE`, resolution telemetry), custom frameless dark QML UI, global exception hook, and rotating logging. *(Unit test suites `test_socket_client.py` & `test_video_stream.py` present in `9-JUL-2026`.)*
- **Resume Bullets:**
  - *Built **Thermal Camera BCCA**, a cross-platform (Windows `.exe`, Ubuntu, NVIDIA Jetson) PySide6 / QML viewer streaming RTP/H.264 over UDP via GStreamer with automatic `nvv4l2decoder` hardware acceleration fallback, auto-reconnecting TCP telemetry/control, `pytest` coverage, and automated PowerShell/PyInstaller packaging.*

#### 12. NORTHTECH-AIcode — Jetson Tracking, Stabilization & Radar Fusion (`NORTHTECH-AIcode`)
- **Workspace Path:** `OLD/NORTHTECH-AIcode/Tracking_Integration` *(older copies in `SRNT/OLD/*/Tracking_Integration`; cleaned Orin NX package in `DEMO-GUNNER/14-may-2026/TRACKING_PTU/New_clean_code`)*
- **Attribution:** **Snapshot / Mixed** — Custom integration/tracking code (`Tracker_Code/`, `stab.cpp`, `am62_radar.py`, `rpn_track.py`) combined with upstream `dusty-nv/jetson-utils`, adapted `Linaom1214/TensorRT-For-YOLO-Series`, and prebuilt `MediaMTX` v1.12.2
- **Stack & Protocols:** Python 3.8+, FastAPI `0.135`, OpenCV `4.13` (CUDA Farneback optical flow in `stab.cpp`), TensorRT / PyCUDA / DLA, YOLOv5 (drone/ship/VisDrone/COCO engines), DaSiamRPN ONNX, Norfair `2.3`, FilterPy `1.4.5` (3D Kalman), `dt_apriltags`, VGG16 + Fuzzy C-Means (`DroTrack`), GStreamer `nvv4l2h264enc`, MJPEG, UART Radar, thermal radiometry
- **Key Features:** FastAPI tracking server (`:8080`), homography camera-motion compensation, multi-variant drone/seeker detection, TI AM62 UART radar 3D Kalman tracker (`am62_radar.py`), CUDA video stabilization, and thermal temperature parsing (`irpythermal.py`).

#### 13. CACTUS Edge Human Detection & KCF Tracking POC (`CACTUS`)
- **Workspace Path:** `OLD/CACTUS/cactus-rtsp/detect.py`
- **Attribution:** **Personal / R&D POC** (snapshot, `2026-12-09`)
- **Stack:** Python 3, `cactus_compute 4.3.1` (`cactus.Mirage()`), `opencv_contrib_python 5.1.0`, RTSP
- **Key Features:** Single-file (~450 lines) RTSP human detection POC decoupling async `cactus.Mirage()` inference (every 0.7 s, normalized box parsing filtered to person classes) from real-time OpenCV KCF inter-frame tracking with live FPS/person HUD overlay.

#### 14. MediaMTX RTSP→WebRTC Gateway & Dual-Stream WHEP Recorder (`WEBRTC`)
- **Workspace Path:** `OLD/WEBRTC`
- **Attribution:** **Personal / R&D POC** (`2026-05-19`)
- **Stack:** Python 3 (scaffold generator), Docker (`bluenviron/mediamtx`), WebRTC / WHEP, `MediaRecorder` API, HTML5/CSS/JS
- **Key Features:** Containerized RTSP-to-WebRTC gateway with standalone dual-stream browser WHEP recorder (`record.js`, 408 lines; WebM VP9/VP8/MP4, PNG snapshots, emergency auto-download on `beforeunload`) — architectural precursor to `Sentinel/17SEP2026`.

---

### C. Industrial Data, Streaming Pipelines, Packaging & Diagnostics

#### 15. SSDR & CHECK-APP — Solid-State Data Recorder & Cross-Platform Verifier (`SSDR`)
- **Workspace Path:** `OLD/SSDR/08DEC2026/V0` (`SSDR/SSDR` + `CHECK-APP-linux--windows/CHECK-APP`)
- **Attribution:** **Snapshot / No Git** (custom Python/PySide6/QML applications)
- **Date Range:** Oct 2026 – Dec 2026 *(latest release `2026-12-08`)*
- **Stack & Protocols:**
  - *SSDR (NVIDIA Jetson Xavier `aarch64`):* Python 3.10+ (runtime compat down to Python 3.6 / PyQt5 5.9+), PySide6 / QML, `pyserial`, sysfs GPIO HAL (`/sys/class/gpio` + mock backend), dual UART (`COM1`/`COM2`), binary `.bin` + JSON sidecars, `pytest`
  - *CHECK-APP (Linux `x86_64` & Windows 10/11):* Python 3.6.9+ compatible, PySide6 `6.6.3.1` / QML, Paramiko (agentless SSH `/proc`/`/sys`/`df`/`ip` telemetry), `psutil`, bidirectional ICMP ping, offline `DummySimulator`, CSV/JSON export, `pytest`
- **Key Features & Verified Tests:**
  - **`SSDR`:** Thread-safe fixed ring buffer (`256 × 64 KB` blocks, `RLock`/`Condition`, sequence counters, explicit `BufferOverflowError` so data is never silently dropped), dedicated `WriterWorker` with size rotation & JSON sidecars, explicit recording FSM (`IDLE → READY → RECORDING → STOPPING → ERROR`), HEX/ASCII/MSG UART command presets, disk-capacity watchdog, detached log window, and **`108` `pytest` test functions** *(README notes 111 incl. parametrized cases)*. Built into a **`37 MB` `aarch64` AppImage**.
  - **`CHECK-APP`:** 6-page QML diagnostic dashboard (System Health, Ethernet Test, Resource Monitor w/ rolling CPU charts, Logs, Settings, About), light/dark themes, agentless remote SSH monitoring (never saves SSH passwords), bidirectional ping, and **`67` `pytest` test functions**. Built into a **`61 MB` `x86_64` AppImage** (Docker Ubuntu 20.04 `GLIBC 2.31` builder) and **Windows `.exe`** (`build_windows.bat` + PyInstaller).
- **Resume Bullets:**
  - *Developed **SSDR** (Solid-State Data Recorder) for NVIDIA Jetson Xavier (`aarch64`) in Python / PySide6 / QML with dual-UART HEX/ASCII/MSG workers, a zero-silent-drop `256 × 64 KB` thread-safe ring buffer, recording state machine, sysfs GPIO HAL, disk watchdog, **108 `pytest` functions**, and a standalone 37 MB `aarch64` AppImage.*
  - *Built **CHECK-APP**, a cross-platform (Linux AppImage + Windows `.exe`, Python 3.6.9+ compatible) agentless SSH & ICMP verification dashboard with live `/proc`/`/sys` telemetry, rolling charts, offline simulation mode, CSV/JSON export, and **67 `pytest` functions**.*

#### 16. Kafka Gimbal/LRF Telemetry Producer & Zero-Copy SHM→RTSP Relay (`KAFKA`)
- **Workspace Paths:** `OLD/KAFKA/29OCT2026-py/V1/KAFKA` (latest producer) · `OLD/KAFKA/OLD/07OCT2026/V0/ShmToRtsp` · `OLD/KAFKA/OLD/1-OCT-2026/V0/Kafka` (Flask Web Panel)
- **Attribution:** **Snapshot / No Git** *(note: `shm_to_rtsp.py` header notes AI-assisted authoring)*
- **Date Range:** Sep 2026 – Oct 2026 (`2026-09-07` – `2026-10-29`)
- **Stack & Protocols:** Python 3, `confluent-kafka` (`lz4`, `acks=1`, `linger.ms=5`), HTTP keep-alive (`/get_imu`, `/continuous`), TCP LRF socket, `pygame` jog mode, Flask 3 + Flask-SocketIO (earlier web panel), GStreamer 1.0 + `GstRtspServer`, POSIX `shared_memory`, NumPy, OpenCV, `systemd`
- **Key Features:**
  - **Telemetry Producer (`kafka_Controller_producer.py`, 1,063 lines):** Decoupled 20 Hz IMU gimbal poller + 10 Hz TCP LRF client + optional Pygame jogger publishing config-driven `OP_INTERCEPT_MISSION` / `OP_UPDATE_INTERCEPT` envelopes to Kafka topic `sensor.intercept.data`; includes `dummy.py` HTTP+TCP simulator and `KafkaProducer.service` systemd unit.
  - **Web Control Panel (earlier snapshots):** Flask-SocketIO (`:5050`) hot-reloading `config.json` with timestamped backups, subprocess lifecycle control, and live WebSocket logs.
  - **`ShmToRtsp` (`shm_to_rtsp.py`, 1,109 lines):** Implements **ITU-T H.264 & H.265 SPS Exp-Golomb bitstream parsing** to auto-detect codec/resolution/FPS/pixel format from POSIX SHM or `shmsrc`, dynamically selecting zero-CPU RTP passthrough or ultra-low-latency `x264enc` (`zerolatency`, `bframes=0`, `ref=1`) multi-client RTSP serving (`:8555/live`).
- **Resume Bullets:**
  - *Engineered a high-frequency **Apache Kafka** telemetry pipeline (`confluent-kafka`, `lz4`) polling gimbal IMU (20 Hz HTTP) and LRF rangefinder (10 Hz TCP) data into mission/intercept JSON events, complete with hardware simulator, Pygame jog mode, Flask-SocketIO control panel, and `systemd` deployment.*
  - *Built **ShmToRtsp**, a dynamic GStreamer RTSP server featuring custom H.264/H.265 SPS Exp-Golomb bitstream parsing to auto-detect shared-memory streams and choose zero-transcode RTP passthrough vs ultra-low-latency H.264 encoding.*

#### 17. BCCA-Updater — Multi-Device SSH/SFTP Deployment Tool (`Python-Updater`)
- **Workspace Paths:** `OLD/Python-Updater/26-may-2026/BCCA-UPDATER` (latest) · `bitmapper-installer` (Git repo + `Barrel_ABCR_scripts/`)
- **Attribution:** **Primary Author (Company)** — `5 / 9` commits on `bitmapper-installer` (with Vanshika `2`, Kalpesh Barve `1`, Ramkrushna Maheshwar `1`)
- **Date Range:** Jan 2026 – May 2026 *(repo history `2025-07-08` – `2026-02-09`; snapshots through `2026-05-26`)*
- **Stack & Protocols:** Python 3.9+, PySide6 (Qt Widgets HUD + earlier QML experiment), Paramiko (SSH/SFTP), `psutil`, `ipaddress`, Zenity `sudo -A`, PyInstaller, `appimage-builder` (`BCCA-Updater-1.0-x86_64.AppImage`)
- **Key Features:**
  - Step-gated dark HUD supporting preset device registry (`BCCA CONTROLLER`, `TRAIL CAMERA`, `GCS UNIT`, `PAYLOAD CONTROLLER`) and manual mode across 3 deployment modes (`mirror`, `binary` with `.bak` rollback + `systemctl` restart, and `remote_unzip`) with guarded target path validation (`_guard_path()`).
  - Auto-detects wired/USB RNDIS/CDC-ECM Ethernet interfaces, configures a temporary same-subnet IP for direct device flashing, and restores DHCP afterward via `dhclient`.
  - Repo also bundles `Barrel_ABCR_scripts/` (NXP i.MX8MM EVK DTBs, kernel modules, eMMC flash/partition scripts, systemd units, `gyro_udp.py`, `laser.py` — authored by team/Vanshika).
- **Resume Bullets:**
  - *Built **BCCA-Updater** (5/9 commits), a PySide6 + Paramiko SSH/SFTP AppImage deployment utility automating USB/Ethernet interface detection, temporary subnet setup, multi-mode build deployment (`mirror`, `binary` w/ `.bak` rollback, `remote_unzip`), guarded path checks, and `systemd` service restarts across 4 embedded hardware targets.*

#### 18. BMIT Camera Manager — Packaging, Docker & Updater Integration (`BMIT_INSTALLER`)
- **Workspace Paths:** `OLD/BMIT_INSTALLER/GIT-CODE/desktop-pyside` (branch `dev-mpise`) · `GIT/desktop-pyside` (`dev-shreya` w/ local Docker/PyInstaller files) · `BMIT-INSTALLER` (bare Qt6 Widgets scaffold)
- **Attribution:** **Contributor (Team Repo)** — `2` commits by Manoj Pise on `dev-mpise` (`2026-03-23`) inside shared `camera-apps/desktop-pyside` repo (1,686+ commits across Aniruddha Supe, Tejal Samuel, Minahaj Momin, Ganesh Chaudhari, Shreya, etc.)
- **Date Range:** Mar 2026 *(upstream repo `2023-04-18` – `2026-02-27`)*
- **Stack (full app + local packaging):** Python 3.10, PySide6 `6.2.4`, SQLAlchemy + Alembic (**37 migrations** on SQLite), GStreamer 1.0, OpenCV, Paramiko, Socket.IO, `pyudev`, `pycryptodomex`, Docker (`ubuntu:22.04`), PyInstaller `--onefile`, NSIS (`BitmapperCameraManagerInstaller.exe`)
- **Verified Manoj Pise Additions:** Embedded `BCCA-UPDATER` (`UPDATER/`) into `desktop-pyside` on `dev-mpise`, added documentation, and maintained local Ubuntu Docker (`Dockerfile`, `Dockerfile.build`, `docker.sh`), PyInstaller (`pyinstaller.sh`), and SQLite admin-seeding (`database.sh`) tooling in the `GIT/` checkout. *(Note: `BMIT-INSTALLER/CMakeLists.txt` is an empty default Qt Creator scaffold.)*

#### 19. MenuTrace — PCB Manufacturing Traceability & QC Platform (`MANUTRACE` → `MenuTrace`)
- **Workspace Paths:** `OLD/MANUTRACE/28OCT2026/V0` (V2 FastAPI + React) · `OLD/MANUTRACE/OLD/22-JUL-2026/antiGravity` (V1 Express + React + PyVISA)
- **Attribution:** **Snapshot / No Git** (custom V1 & V2 full-stack application; *do not confuse with the unmodified upstream clone `OLD/15-JUL-2026/full-stack-fastapi-template`*)
- **Date Range:** Apr 2026 – Oct 2026
- **Stack & Protocols:**
  - *V2 Backend:* FastAPI `0.115`, Uvicorn, SQLAlchemy `2.0.35`, Alembic `1.13.3`, SQLite (`menutrace.db`), Pydantic `2.9`, JWT + RBAC (`Admin`/`Manager`/`Engineer`, `python-jose`, `passlib`/`bcrypt`), OpenPyXL `3.1.5` (multi-sheet Excel reports), `python-docx` (auto-generated `API_DOC.docx`), `httpx`, `websockets`
  - *Frontend (actual `package.json`):* **React 19.2**, Vite 5.4, **Tailwind CSS 3.4**, `react-router-dom`, Chart.js, `html5-qrcode`, `react-qr-code`, Axios
  - *Hardware QC Agent (V1 `client_agent/qc_agent.py`):* Flask + **PyVISA** SCPI bridge targeting a **Keithley SMU** lab instrument over TCP (`:5025::SOCKET`)
  - *Deployment:* `RunAll.sh`, `PublicHost.sh` (Dockerized **Cloudflare Zero-Trust `cloudflared`** quick tunnels), `mTrace.service` (`systemd`)
- **Key Features:** **80 `@router.` route decorators** across 9 FastAPI routers (auth, users, PCB CRUD/batches/assemblies, QC scans, products, dual-registered SCPI hardware trigger-polling bridge w/ 15 s heartbeat, audit logs, Excel reports, plus 28 legacy compatibility routes), **15 frontend pages** incl. live camera QR scanning, and full V1 (Node/Express) → V2 (FastAPI) migration.
- **Resume Bullets:**
  - *Built **MenuTrace**, a full-stack PCB manufacturing traceability & QC system (migrated from Express to **FastAPI 0.115 / SQLAlchemy 2.0 / Alembic** + **React 19 / Vite / Tailwind CSS**) with 9 API routers (80 route decorators), JWT RBAC, live camera QR scanning (`html5-qrcode`), audit logs, multi-sheet Excel exports (`OpenPyXL`), and auto-generated API docs.*
  - *Integrated a **PyVISA / SCPI** instrument bridge for automated Keithley SMU QC test collection and deployed via `systemd` + Dockerized Cloudflare Quick Tunnels (`cloudflared`).*

---

### D. AI Tooling, Full-Stack Web & Productivity Utilities

#### 20. STOCK-AI — AngelOne Model Context Protocol (MCP) Server (`RUNNING/1-CODE/ANTIGRAVITY`)
- **Workspace Path:** `RUNNING/1-CODE/ANTIGRAVITY` (`github.com/manojpise/FUND.git`)
- **Attribution:** **Personal** — `2 / 2` commits by Manoj Pise (`2026-09-05`)
- **Stack & Protocols:** Python 3.10+, `mcp[cli]`, `smartapi-python` (AngelOne SmartAPI), `pyotp` (auto TOTP 2FA), `python-dotenv`, `websocket-client`, `requests`
- **Key Features:** Registers **21 `@mcp.tool()` endpoints** for natural-language trading inside Antigravity IDE across Auth (2), Portfolio/Margins/Positions (6), Order Book/Trade Book/Execution (5), Market Data across NSE/BSE/NFO/MCX (4), and GTT Rules (4). Includes untracked standalone momentum/quality cron script `auto_trade.py` (`dry_run=True` default).
- **Resume Bullets:**
  - *Built **STOCK-AI** (`angelone-mcp`), a Python **Model Context Protocol (MCP)** server exposing **21 brokerage tools** over AngelOne SmartAPI with automated TOTP 2FA covering authentication, holdings/margins, live order & GTT execution, and NSE/BSE/NFO/MCX market data.*

#### 21. Google Photos Storage Transfer Apps (`RUNNING/1-CODE/GOOGLE_PHOTOS`)
- **Workspace Paths:** `05NOV2026/GOOGLE-PHOTOS` (V2 FastAPI/React/TS — **newer** than `06NOV2026-OLD`) · `OLD/26AUG2026/photos-transfer-app` (V1 Flask/Partner Sharing)
- **Attribution:** **Personal** (snapshot / no git)
- **Date Range:** Aug 2026 – Nov 2026
- **Two Distinct Architectures:**
  - **V2 (`05NOV2026/GOOGLE-PHOTOS` — Automated Two-Account Transfer):** FastAPI `0.115`, async SQLAlchemy 2.0 (`asyncpg` PostgreSQL 16 with automatic `aiosqlite` SQLite fallback), Google Photos API OAuth 2.0, `aiohttp`/`tenacity`, WebSocket progress (`/ws/{job_id}`), React 18.3 + TypeScript 5.6 + Vite + TanStack Query, Docker Compose, Puppeteer checks.
  - **V1 (`OLD/26AUG2026/photos-transfer-app` — Zero-Bandwidth Storage Wizard):** Flask 3.0.3, Gunicorn 22 (multi-stage Node 20 → Python 3.12 Dockerfile), minimal `drive.metadata.readonly` OAuth scope, thread-safe TTL/LRU session store, optional Google Takeout ZIP parser, interactive Demo Mode, `pytest` + frontend tests, 590-line flow doc.
- **Resume Bullets:**
  - *Built two **Google Photos Storage Transfer** web apps: a zero-bandwidth **Flask + React + Docker** Partner Sharing wizard (`drive.metadata.readonly`, Takeout parser, tested backend/frontend) and a **FastAPI + async SQLAlchemy (PostgreSQL/SQLite fallback) + React/TypeScript** automated transfer platform with OAuth 2.0 and live WebSocket job tracking.*

#### 22. Personal 3D & Interactive Portfolios (`RUNNING/1-CODE/PORTFOLIO-folder`)
- **Workspace Paths:** `PORTFOLIO/07SEP2026/V0–V1` (Node/Express/Three.js + Email Scheduler) · `PORTFOLIO/08SEP2026`, `09SEP2026`, `18SEP2026` (Cosmos Studio HTML/CSS/JS + Three.js + Lenis) · `portfolioo-main` (earlier static site)
- **Attribution:** **Personal** *(excluding third-party clones `3d-portfolio` / `akash-3d-portfolio` and unmodified `portfolio-react` Vite starter)*
- **Stack:** Node.js, Express 4.19, Nodemailer 6.9 (5 s cron email queue, recurrence, Ethereal fallback, `.ics` calendar generator), Three.js (Draco WASM, HDR env), Lenis smooth scroll, 60 FPS canvas reel, GitHub stats JSON snapshots
- **Resume Note:** Good portfolio showcase project; keep highlight concise unless applying for frontend/creative-dev roles.

#### 23. Django Internship Offer-Letter Apps (`RUNNING/1-CODE/django `)
- **Workspace Paths:** `fierceLeap_tezorra/fierceLeap` (`2` commits, `2025-04-11`) · `internn` (`6` commits, `2025-01-07`)
- **Attribution:** **Personal** (`github.com/manojpisepatil/{fierceLeap,internn}`) *(excluding unmodified `vercel_django/intern-main` template)*
- **Stack:** Django `5.0` / `5.1.4`, ReportLab `4.2.5`, `EmailMessage`, HTML/CSS/JS, Vercel Python 3.12 serverless config (`internn/vercel.json`)
- **Key Features:** Validated internship registration/application forms that dynamically generate branded PDF offer/welcome letters via ReportLab and email them as attachments.

#### 24. Responsive Switcher — Desktop App & Chrome MV3 Extension (`OLD/wordpress/17JUL2026`)
- **Workspace Paths:** `OLD/wordpress/17JUL2026/application` · `OLD/wordpress/17JUL2026/resolution-switcher-extension`
- **Attribution:** **Personal** (`2026-07-17`) *(separate from corporate `pi108-website`, which has `0` commits by Manoj Pise)*
- **Stack:**
  - *Desktop Helper:* Python 3, PySide6 `6.11.1`, `xdotool` (stdin batch automation), Linux X11 coordinate calibration + CRUD preset hotkeys
  - *Browser Extension:* Chrome Manifest V3 (`service-worker.js`, `content.js`, `popup/`), `chrome.debugger` CDP `Emulation.setDeviceMetricsOverride`
- **Key Features:** Dual tooling built for Figma/responsive QA testing to switch Chrome DevTools device viewports instantaneously across custom presets.

#### 25. Developer Utilities & Misc Workspace Files (`OLD/` & `RUNNING/1-CODE/python`)
- **`OLD/ANTIGRAVITY-icon/set_icon_frame.py`:** Python + Pillow + OpenCV + `libX11` (`ctypes`) + `xdotool` + `gsettings` utility pre-rendering 100 circular icon frames to animate the Antigravity IDE dock icon at ~1.5 ms swaps.
- **`OLD/AppImage_Build_Guide 1.txt`:** Developer runbook for packaging Qt 5/6 C++ CMake apps into Ubuntu AppImages with `linuxdeployqt`.
- **`OLD/commands.md`:** Personal SSH/LAN/TI AM62A EVM quick-reference notes (redacted).
- **`OLD/pm.zip` (426 MB, prebuilt binary archive):** Qt 5 Linux bundle containing `ThirdEye` (374 MB, likely custom QGroundControl fork) and `qgroundcontrol-start.sh` — prebuilt artifact, no source code.
- **`RUNNING/1-CODE/python/`:** Two small scratch scripts (`main.py` OOP test, `gemini.py` `google-genai` SDK test — **rotate API key immediately**).

---

## Ready-to-Copy Resume Section Templates

### Professional Summary — Primary (Application & Systems Integration Focus)
> Software Development Engineer specializing in **cross-platform application development and systems integration** across **C++17, Qt 5/6 (QML), Python (PySide6 / Pygame / FastAPI), and modern web stacks (React / Node.js)**. Most experienced leading **SRNT/MRNT** (a `C++17 + Qt/QML` dual-sensor Ground Control Station targeting **NVIDIA Jetson** & Linux consoles) and currently working on the **Trail Camera** application in **Python** (`TI AM62x/AM62A`, `KMS/DRM`, `GStreamer`). Skilled at connecting **camera/embedded teams** and **AI teams** using **WebSockets, REST APIs, TCP/UDP, ZeroMQ, CycloneDDS, Apache Kafka, ONVIF, Serial/UART, and SSH/SFTP**, configuring **GStreamer pipelines** (`RTSP`, `RTP`, `SHM`, `WebRTC/WHEP`), and delivering reproducible builds (`Docker`, `AppImage`, `PyInstaller`, `Cython ARM64`, `systemd`).

### Professional Summary — Alternate (Full-Stack / Python / API & Real-Time Focus)
> Full-Stack & Integration Software Engineer building real-time control dashboards, streaming gateways, and API-driven platforms with **Python (FastAPI, Flask-SocketIO, Django, Pygame/PySide6), React 19 / TypeScript, Node.js/Express, PostgreSQL/SQLite, and Docker**. Currently contributing to a production **Python Trail Camera** application (`GStreamer`, `SQLite`, `i18n`, Cython ARM64 packaging) with prior flagship work on **SRNT/MRNT** (`C++17 + QML` on NVIDIA Jetson), plus live video (`RTSP`, `WebRTC`), full-duplex telemetry (`WebSockets`, `Kafka`, `ZeroMQ`), hardware/lab APIs (`PyVISA/SCPI`, `ONVIF`, `WebHID`), and **Model Context Protocol (MCP)** AI tooling.

### Top 8 High-Impact Resume Highlights (Defensible, No Fabricated Metrics)
1. **★ SRNT / MRNT Ground Control Station — Flagship Project (`C++17 · Qt 5/QML · NVIDIA Jetson · GStreamer · REST/TCP`):** Led development (`20/23` commits) of a ~14.7k-LoC dual-sensor (Day/Thermal) operator application targeting **NVIDIA Jetson** and Linux consoles — configuring **GStreamer RTSP/SHM/UDP pipelines** and multi-threaded MP4 recording, connecting camera/LRF controllers via an ACK-queued TCP client, calling **AI-team REST APIs**, integrating SDL2 joysticks, and packaging `GLIBC ≤ 2.31` AppImages with `systemd` kiosk lockdown.
2. **🟢 Trail Camera Application — Current Active Project (`Python · Pygame KMSDRM · GStreamer · TI AM62x/AM62A · Cython`):** Active contributor (`13` commits on `dev-mpise`) building the **Python** trail camera UI & integration layer: KMS/DRM rendering with dynamic GStreamer display master handoff, V9/V11 codebase unification, Docker **Cython ARM64** cross-compile + SFTP deploy pipeline (33 `.so` modules), Pango Devanagari i18n, dev PIN unlock, SD/eMMC storage visibility, and a companion Web Crypto AES-256-CBC QR payload inspector.
3. **PTZ ONVIF Server & WebRTC Recorder (`Python · Flask · Spyne · WebRTC · CANopen`):** Led development (`7/12` commits) of a 13-service ONVIF SOAP 1.2 server bridging SocketCAN/CANopen servo control and TCP camera optics/ISP commands to a browser control center with Gamepad driving and dual-stream WebRTC WHEP recording (`ffmpeg.wasm` MP4 remux).
4. **BMP-DNS Sight HUD & Gunner Sight Ecosystem (`Qt 5/QML · WebSockets · WebHID · REST API`):** Built the C++17/QML dual-camera armored-vehicle sight UI (`15/36` commits on `dev-mpise`) communicating with the embedded/camera team over auto-reconnecting **WebSockets** (Fusion Calibration, Auto NUC, BITE diagnostics), built a Three.js/**WebHID** DualSense controller SDK connecting to AI-team **FastAPI/WebSocket** endpoints (`Gunner Sight v0`), and contributed AI-service integration to `DEMO-GUNNER` (ZeroMQ/CycloneDDS).
5. **SSDR & CHECK-APP (`Python · PySide6/QML · UART · SSH/ICMP · pytest`):** Built a Jetson Xavier (`aarch64`) data-recorder application (zero-silent-drop `256 × 64 KB` ring buffer, dual-UART FSM, GPIO HAL, 108 `pytest` functions, 37 MB AppImage) paired with a cross-platform (Linux AppImage + Windows `.exe`) agentless **SSH/ICMP** diagnostic dashboard (67 `pytest` functions).
6. **Body-Worn Camera & Thermal Camera BCCA (`TI AM62Ax · Jetson · GStreamer · PySide6`):** Contributed `9` commits to the TI AM62Ax body-worn camera app/daemon (event-loop latency refactor, JSON IPC race fixes, `gstd` pipeline fixes, Yocto build docs) and built **Thermal Camera BCCA** (`5` commits on branch — Windows `.exe`, Ubuntu, Jetson PySide6/GStreamer RTP/H.264 viewer with TCP control).
7. **Sentinel 32-Ch Matrix, ATTO Thermal Center & Kafka/ShmToRtsp (`go2rtc · WebRTC · PySide6 · Kafka · GStreamer`):** Built a Dockerized 32-channel RTSP-to-WebRTC command matrix (`go2rtc` + Express 5 + PySide6), a 3-tab Lynred thermal camera suite (`ATTO640`/`1280`/`640-FPGA`), a `confluent-kafka` (`lz4`) IMU/LRF telemetry producer w/ Flask-SocketIO UI, and a dynamic H.264/H.265 SPS-parsed `ShmToRtsp` relay.
8. **MenuTrace & STOCK-AI MCP (`FastAPI · React 19 · Tailwind · PyVISA · MCP`):** Built an 80-decorator FastAPI + React 19 PCB traceability platform with JWT RBAC, QR scanning, Excel exports, and Keithley SMU PyVISA integration, plus a 21-tool AngelOne SmartAPI **MCP server** connecting AI agents to brokerage APIs.

---

## Third-Party, Upstream, Template & Team-Owned Codebases (Do NOT Claim as Authored)

| Workspace Path | Actual Source / Owner | Why It Is in the Workspace |
|---|---|---|
| `RUNNING/1-CODE/PORTFOLIO-folder/PORTFOLIO/*/3d-portfolio` & `akash-3d-portfolio` | `github.com/akashrmalhotra/3d-portfolio` (Akash Malhotra) | Reference 3D React/Three.js portfolio clone (identical copies) |
| `RUNNING/1-CODE/PORTFOLIO-folder/portfolio-react` | Default Vite + React starter template | Incomplete setup with copied static assets; `src/App.jsx` unmodified |
| `RUNNING/1-CODE/django /vercel_django/intern-main` | Official `vercel/examples/python/django` starter | Reference deployment template |
| `OLD/MANUTRACE/OLD/15-JUL-2026/full-stack-fastapi-template` | `github.com/fastapi/full-stack-fastapi-template` (1,392 commits) | Reference FastAPI template |
| `OLD/NORTHTECH-AIcode/Tracking_Integration/jetson_utils_installation/jetson-utils` | `github.com/dusty-nv/jetson-utils` (666 commits) | Upstream Jetson utility dependency |
| `OLD/NORTHTECH-AIcode/Tracking_Integration/TensorRT-NMS-YOLO-cuda-python` | Adapted from `github.com/Linaom1214/TensorRT-For-YOLO-Series` | Upstream TensorRT YOLO export/NMS wrapper (paired with custom `.engine`/`.onnx` models) |
| `OLD/NORTHTECH-AIcode/.../mediamtx_v1.12.2_linux_armv6` | Upstream MediaMTX binary | Prebuilt RTSP/WebRTC relay binary |
| `OLD/Sentinal/17SEP2026/bin/go2rtc` & `public/js/video-rtc.js` | AlexxIT `go2rtc` v1.9.14 / `VideoRTC` v1.6.0 | Vendored third-party streaming engine & web component |
| `OLD/PTZ/*/sathiya/camera-app-webui` | Sathiya Narayanan (`camera-team-embedded`, 4 commits) | Colleague's Flask TCP camera tool; documented in `apilist.md` |
| `OLD/SRNT/OLD/MRNT_codes/app 3/onvif_server` | `pchordiya` (`onvif_server`, Jun 2025) | Earlier upstream team ancestor of `PTZ`/`polemountPTZ` |
| `OLD/wordpress/pi108-website` | Corporate WP repo (`263` commits: Amit Shinde `135`, Deepak Patil `97`, etc.; `0` by Manoj Pise) | WordPress core + 23 plugins + `twentytwentyone-child` (`Xcaliber`) |
| `OLD/SONY-CONTROLLER/` top-level studio assets | Upstream / CC BY 4.0 *PS5 Controller* (Taohid Animation) + Three.js 0.180 | Base 3D studio adapted into `19NOV2026` fork and `sony.js` GMS SDK |
| `OLD/BodyCamera/*/QTAPP` base & `gpio/src/led_control.cpp` | Texas Instruments `edgeai-gui-app` (2023) & `JetsonGPIO`/`RPi.GPIO` (MIT) | Upstream hardware GUI/GPIO bases extended for BWC |
| `OLD/SONY-CONTROLLER/*/Tracker_Code/vision/Tracker/fast_reid` & `bot_sort.py` | Upstream FastReID / BoT-SORT | Vendored/adapted multi-object tracking components |
| `RUNNING/ATE/DATA/cpb-v1.2` & `VPE_board` | Bitmapper team (`Neil Sancheti`, `Pragati Ghiware`, etc.) | Legacy C# WinForms test apps being ported into Qt 6 `ate-boards` |
| `RUNNING/ATE/GIT/ate-boards` *(local clone)* | Bitmapper team (`41` commits; `0` by Manoj Pise in local clone, though `origin/dev-mpise` exists) | Shared company ATE platform (verify exact personal work before citing) |
| `OLD/pm.zip` | Prebuilt Linux Qt 5 `ThirdEye` / QGroundControl bundle | Binary archive only (no source) |

---

## Corrections Made & Discrepancies Found

| Location | Found Issue / Typo / Drift | Correction / Clarification |
|---|---|---|
| User request | `realme.md` | Created proper `README.md` at workspace root |
| `OLD/Sentinal/` | Spelled `Sentinal` throughout folder & CMake | Canonical English spelling is **Sentinel** (`Sentinal` kept when referencing paths/QML URI) |
| `OLD/MANUTRACE/` | Outer folder `MANUTRACE` vs product/DB/app `MenuTrace` | Actual app name is **MenuTrace** (systemd unit `mTrace.service`) |
| `OLD/MANUTRACE/28OCT2026/V0/README.md` | Claims React 18, "Vanilla CSS (zero Tailwind)", and "49 canonical + 26 compat" routes | Actual `package.json` uses **React `^19.2.0`** + **Tailwind CSS `^3.4.17`**; code has **80 `@router.` decorators** (52 non-compat + 28 compat) |
| `OLD/Python-Updater/...` | `requirnment.txt`, `BCDA_Updater` (in `update.md`), `Pyintaller/`, `connetion.sh` | Standardize to `requirements.txt`, `BCCA-Updater`, `PyInstaller`, `connection.sh` |
| `OLD/Python-Updater/.../main_window.py` | Footer says `"AES-256-GCM \| COMM: SECURE"` | Cosmetic label only — transport is standard SSH/SFTP via Paramiko (`AutoAddPolicy`) |
| `OLD/UNDER_WATER_360/...` | Class named `SerialHandler` | Actually uses **`QTcpSocket`** (TCP socket), not serial port |
| `OLD/KAFKA/OLD/07OCT2026/` & `config.json` | `Tesing-PAUD`, `gimble_id` | Typo for `Testing-PAUD` and `gimbal_id` (script accepts `--gimbal-id` alias) |
| `OLD/SRNT/16NOV2026/MRNT/BUILDING.md` | Intro says Ubuntu 22.04 Jammy vs Focal (`GLIBC ≤ 2.31`) builder | `executable.sh` targets `focal:20.04` builder image; also `emmergency_mrnt_5.12` typo & `Binding ` trailing space |
| `OLD/SRNT/` & `OLD/GCS-APP/` | Duplicate copies of `SRNT/31AUG2026/MRNT` | Present in `SRNT/31AUG2026`, `GCS-APP/MRNT`, and `PTZ/02SEP2026/MRNT` (only `config/settings.json` differs) |
| `OLD/PTZ/PTZ_GIT/ptz-camera/` | `/absoulte_ui`, `BMITPTZ_search_hepler.py`, `opration` | Typos in internal route/filename/param |
| `OLD/SSDR/08DEC2026/V0/SSDR/README.md` | Claims "111 tests" | Verified `108` `def test_` functions (`pytest` parametrization likely yields 111 items) |
| `OLD/BMIT_INSTALLER/` | `desktop-app/requirements.txt` lists `serial` | Should be `pyserial` (already fixed in `Dockerfile`); `desktop-app/Readme.md/` is an empty directory |
| `OLD/DEMO-GUNNER/` | `ai/ai_zwq_service.py` (in `1-jun-2026`); `dds_sender.cpp` stub | Typo for `zmq`; real `dds_write()` lives in `2-jun-2026/QML-UI` |
| `OLD/WEBRTC/record.js` | Comments reference `/camera/` & `/camera1/` | `STREAM_URLS` currently duplicates `/camera/` twice |
| `OLD/BMP_DNS/BMP_DNS_GIT/bmp_sight` | `CMakeLists.txt` links SDL2/CURL/GStreamer | Unused by active `dev-mpise` QML binary (remnants from `NOV-25` iterations) |
| `RUNNING/1-CODE/ANTIGRAVITY` | `angelone-mcp/README.md` says "20 tools"; paths omit `/RUNNING/` | Code registers **21 `@mcp.tool()` endpoints**; update `.agents/mcp_config.json` & `auto_trade.py` paths to include `/RUNNING/` |
| `RUNNING/1-CODE/GOOGLE_PHOTOS` | Folder `05NOV2026` vs `06NOV2026-OLD` | `05NOV2026` is actually **newer** (modified `2026-11-06`, adds Puppeteer + `gphotos.db`) |
| `RUNNING/1-CODE/django ` | Trailing space in directory name; bloated `pip freeze` `requirements.txt` (126–189 pkgs incl. Windows `file:///C:/...` path) | Rename folder to `django` and trim `requirements.txt` to actual dependencies (`Django`, `reportlab`, `python-dateutil`) |
| `RUNNING/ATE/GIT/ate-boards` | `ate_borads_db`, `AutoTest_StaustBox.qml`, `usewrmange_Icon.svg`, stale `Modules/README.md` | Typos + leftover docs from "Scanning Camera" project |
| `RUNNING/ATE/DATA/ate-boards-pragati-ui` | New files (`BoardProtocol.h`, `MemoryTestEngine.cpp`, `SessionService.*`, `VPE/*`, `verify_combined_ate.cpp`) | Currently **0-byte empty files**; `CMakeLists.txt` missing `SerialPort` in `find_package(Qt6 ...)` |
| `RUNNING/ATE/DATA/cpb-v1.2` | `CPB_V1.1/` holds `CPB_V1.2.csproj`; `mulitboot.*` duplicate | Legacy project folder/filename quirks |
| `RUNNING/1-CODE/PORTFOLIO-folder` | `backend_status_and_pending_tasks.md` lists `/api/contact`, `/api/schedule-email` | Actual `server.js` exposes `/api/resume`, `/api/email/{send,schedule,queue,trigger,calendar}`, `/api/system/status` |
| `OLD/BMIT_INSTALLER/BMIT-INSTALLER` | Root `.vscode/settings.json` sets `cmake.sourceDirectory` here | Points to a bare empty Qt Creator scaffold |

---

## Security & Workspace Hygiene Checklist (Action Items — No Secrets Shown)

- [ ] **Rotate exposed API key:** `RUNNING/1-CODE/python/gemini.py` contains a hardcoded API key literal — revoke/rotate immediately and switch to `os.environ`.
- [ ] **Protect MCP credentials:** `RUNNING/1-CODE/ANTIGRAVITY/.agents/mcp_config.json` is not in `.gitignore` — gitignore it or move credentials strictly to `.env` / OS keychain.
- [ ] **Remove hardcoded passphrases / credentials / private IPs** before pushing or sharing archives:
  - `OLD/TRAIL-CAM/FRONTEND/TEST-APP-USING-WEB/crypto.js` & `camera-gui/services/encrypt_service.py` (shared passphrase), plus `hotspot_password.txt`
  - `OLD/Python-Updater/26-may-2026/BCCA-UPDATER/devices.py` (plaintext device credentials & private IPs)
  - `OLD/BMIT_INSTALLER/.../database.sh` (default seeded admin password)
  - `OLD/KAFKA/` `.secret_key` files & fallback private IPs
  - `OLD/MANUTRACE/28OCT2026/V0/backend/.env` & seeded default README credentials
  - `OLD/PTZ/` `server_constants.py` & `Rest_api/motion_api.py` (default credentials/IPs & self-signed certs)
  - `OLD/SRNT/` headers & `PowerController` (fallback private IPs & `StrictHostKeyChecking=no`)
  - `OLD/SONY-CONTROLLER/` `install_service.sh` (placeholder password var & hardcoded user path)
  - `RUNNING/ATE/GIT/ate-boards` (`config.properties` DB credentials; reversible `password_enc` column)
  - `RUNNING/ATE/DATA/VPE_board/VPE_P1_TemporaryKey.pfx` (signing certificate file)
- [ ] **Clean up duplicate archives & venvs** if archiving for GitHub: `OLD/3-stream-application.zip` (69 MB), `OLD/pm.zip` (426 MB), `RUNNING/1-CODE/GOOGLE_PHOTOS.zip` (57 MB), redundant dated snapshots, and local `env/` / `.venv/` folders.
- [ ] **Verify `OLD/wordpress/pi108-website`** and **`RUNNING/ATE/GIT/ate-boards`** commit history before citing, and confirm personal contribution scope for every shared team repository.
