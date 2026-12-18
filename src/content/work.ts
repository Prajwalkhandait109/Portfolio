import { gatewayInputSize, metricInText, metrics } from "./metrics";
import type { CaseStudy } from "./types";

/**
 * Professional work. Everything in this file was done for an employer:
 * keep it to what is cleared for publication. No source code, internal
 * addresses, schemas, customer names, footage or real faces.
 */

export const employer = {
  name: "IAM Pvt. Ltd.",
  role: "Software Developer Intern",
  period: "January 2026–present",
  periodShort: "Jan 2026–present",
} as const;

export const workIntro = `Three systems I built as a ${employer.role} at ${employer.name}, ${employer.period}. The code belongs to my employer, so each one links to a write-up instead of a repository.`;

const m = metrics;

/**
 * Each case study is 180–300 words across `lead` and `sections`
 * (`npm run check` counts them).
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "face-recognition-platform",
    index: "01",
    name: "Face AI",
    descriptor: "Face recognition platform",
    metricKeys: ["faceInference"],
    home: {
      outcome:
        "I designed, built and deployed a face recognition platform that other applications integrate with.",
      summary:
        "Images are stored and queued, a worker runs the model, and the application gets its result by callback. Every search stays inside one organization’s enrolled faces.",
      tools: ["FastAPI", "InsightFace", "ONNX Runtime", "pgvector", "RabbitMQ", "Docker Compose"],
      figure: {
        diagram: "face-scope",
        label: "Organization-scoped search",
        caption: "A search is compared only with faces enrolled by the organization that sent it.",
      },
    },
    meta: {
      title: "Face AI: a face recognition platform",
      description: `Case study: how I designed, built and deployed an asynchronous face recognition platform with FastAPI, InsightFace, ONNX Runtime and pgvector. Average model inference time ${metricInText(m.faceInference)}.`,
    },
    role: "Design, build and deployment",
    stack: [
      "FastAPI",
      "InsightFace",
      "ONNX Runtime",
      "PostgreSQL",
      "pgvector",
      "RabbitMQ",
      "MinIO",
      "SFTPGo",
      "Docker Compose",
      "Linux",
    ],
    lead: "Face AI lets integrated applications enroll people and find them again in new images. Two things shaped it: inference takes long enough that callers should not wait on it, and each organization’s faces have to stay separate. I designed, built and deployed the platform.",
    sections: [
      {
        id: "how-it-works",
        label: "How it works",
        paragraphs: [
          "Images come in through SFTPGo and are stored in MinIO, and each one is queued on RabbitMQ. A worker runs InsightFace models on ONNX Runtime, searches the enrolled faces held in PostgreSQL with pgvector, and saves the outcome.",
          "The platform also manages enrollments, handles duplicates and tracks a processing status for every image. It runs under Docker Compose on Linux.",
        ],
        figure: {
          diagram: "face-flow",
          label: "Processing flow",
          caption: "The application hands over an image and is called back when the result is ready.",
        },
      },
      {
        id: "decision",
        label: "Design decision",
        heading: "Process images asynchronously",
        paragraphs: [
          "Uploading an image does not wait for the model. The image is stored and queued, and the result reaches the application later through a callback. In between, the application can read the processing status.",
        ],
        tradeoff: {
          gain: "Callers are never held open while the model runs, and a burst of uploads waits in the queue instead of piling onto inference.",
          cost: "The integrating application needs a callback endpoint and has to handle a result that arrives later.",
        },
      },
      {
        id: "search-scope",
        label: "Search scope",
        heading: "Why search scope matters",
        paragraphs: [
          "Every search is limited to the organization that made the request. A face is compared only with faces that organization enrolled, so a match cannot come from another organization’s data. It also leaves fewer candidates to compare.",
        ],
        figure: {
          diagram: "face-scope",
          label: "Organization-scoped search",
          caption: "Other organizations’ enrollments are never part of the comparison.",
        },
      },
      {
        id: "result",
        label: "Result",
        paragraphs: [
          `Average model inference time was ${metricInText(m.faceInference)}. That covers the model step only. It is not total response time: queue wait, storage and callback delivery come on top.`,
        ],
        aside: {
          label: "Limitation",
          paragraphs: [
            "An average says nothing about slow cases, and it is not an accuracy measure. Under load, time to a result depends on the queue as well as the model.",
          ],
        },
      },
    ],
  },
  {
    slug: "video-evidence-capture",
    index: "02",
    name: "Order Recorder",
    descriptor: "Video evidence capture",
    metricKeys: ["recorderInstallations", "recorderDaily"],
    home: {
      outcome:
        "I built recording workflows that capture video evidence when a barcode is scanned or a GPIO signal fires.",
      summary:
        "Clips are retrieved by timestamp, with footage from before and after the trigger. When network storage is unavailable, recordings are saved locally and synchronized later.",
      tools: ["FFmpeg", "RTSP", "GPIO", "REST APIs"],
      figure: {
        diagram: "recorder-timeline",
        label: "Pre-roll and post-roll",
        caption: "Footage is retrieved by timestamp, so a clip can begin before its trigger.",
      },
    },
    meta: {
      title: "Order Recorder: video evidence capture",
      description: `Case study: barcode- and GPIO-triggered recording with FFmpeg, pre-roll and post-roll retrieval, and local fallback when storage is offline. Supports ${metricInText(m.recorderInstallations)} and ${metricInText(m.recorderDaily)}.`,
    },
    role: "Recording workflows and REST APIs",
    stack: ["FFmpeg", "RTSP playback", "GPIO", "Barcode triggers", "REST APIs"],
    lead: "Order Recorder captures video evidence for orders. The footage has to cover the moments around a trigger, not only what follows it, and it has to survive a storage outage. I built the recording workflows that do both.",
    sections: [
      {
        id: "how-it-works",
        label: "How it works",
        paragraphs: [
          "A barcode scan or a GPIO signal triggers a recording. The recorder retrieves footage by timestamp using FFmpeg and RTSP playback, starting before the trigger (pre-roll) and ending after it (post-roll). REST APIs serve playback and downloads, with optional watermarking.",
          "The footage before a trigger matters because a trigger only marks a moment: the event it documents has already begun. A clip that starts at the trigger would leave out what led up to it. Pre-roll keeps that part in the evidence.",
        ],
        figure: {
          diagram: "recorder-timeline",
          label: "Pre-roll and post-roll",
          caption: "Footage is retrieved by timestamp, so a clip can begin before its trigger.",
        },
      },
      {
        id: "decision",
        label: "Design decision",
        heading: "Save locally when storage is offline",
        paragraphs: [
          "If network storage is unavailable, the recorder writes the recording to local disk instead of failing. When the storage is reachable again, it synchronizes the local recordings.",
        ],
        tradeoff: {
          gain: "A storage outage does not stop recording.",
          cost: "Until synchronization finishes, those recordings exist only on the local device.",
        },
        figure: {
          diagram: "recorder-fallback",
          label: "Storage fallback",
          caption: "While storage is offline, recordings go to local disk and are synchronized afterwards.",
        },
      },
      {
        id: "result",
        label: "Result",
        paragraphs: [
          `The recording workflows support ${metricInText(m.recorderInstallations)} and ${metricInText(m.recorderDaily)}. Both figures describe current use. Neither is a tested upper limit.`,
        ],
        aside: {
          label: "Limitation",
          paragraphs: [
            "Local fallback narrows the window for losing footage but does not close it. Local disk space is finite, and a device that fails before synchronizing takes its unsynchronized recordings with it.",
          ],
        },
      },
    ],
  },
  {
    slug: "edge-video-analytics",
    index: "03",
    name: "AI Gateway",
    descriptor: "Edge video analytics",
    metricKeys: ["gatewayFps"],
    home: {
      outcome:
        "I built a Raspberry Pi system for people counting, occupancy and restricted-area alerts.",
      summary:
        "YOLOv8 runs through ONNX Runtime on the Pi’s CPU. Centroid tracking and line-crossing logic turn its detections into counts and alerts.",
      tools: ["YOLOv8", "ONNX Runtime", "FastAPI", "React", "Redis", "Raspberry Pi 4"],
      figure: {
        diagram: "gateway-line",
        label: "Line-crossing count",
        caption: "A person is counted when their tracked centroid crosses the counting line.",
      },
    },
    meta: {
      title: "AI Gateway: edge video analytics",
      description: `Case study: people counting on a Raspberry Pi 4 CPU with YOLOv8 and ONNX Runtime at ${gatewayInputSize} input, centroid tracking and line-crossing logic, at ${metricInText(m.gatewayFps)}.`,
    },
    role: "Detection, tracking, APIs and configuration UI",
    stack: ["YOLOv8", "ONNX Runtime", "FastAPI", "React", "Redis", "Raspberry Pi 4"],
    lead: "AI Gateway counts people, tracks occupancy and raises restricted-area alerts from camera video on a Raspberry Pi. The hard part is throughput: detection has to run fast enough on the Pi’s CPU for tracking to keep up. I built the system, from detection to the configuration UI.",
    sections: [
      {
        id: "how-it-works",
        label: "How it works",
        paragraphs: [
          `Each frame is resized to ${gatewayInputSize} and passed to YOLOv8 through ONNX Runtime. Centroid tracking follows each detected person from one frame to the next, and line-crossing logic counts a person when their track crosses the counting line.`,
          "Events are processed through Redis. FastAPI provides health endpoints and a React UI handles configuration.",
        ],
        figure: {
          diagram: "gateway-line",
          label: "Line-crossing count",
          caption: "A person is counted when their tracked centroid crosses the counting line.",
        },
      },
      {
        id: "decision",
        label: "Design decision",
        heading: "Use a small input size",
        paragraphs: [
          `Input resolution sets the cost of every frame. A smaller input gives the model fewer pixels to process, so each frame finishes sooner. Centroid tracking matches people between consecutive frames, so it needs frames to arrive often. I chose ${gatewayInputSize} to keep the frame rate up.`,
        ],
        tradeoff: {
          gain: "More frames per second, which centroid tracking depends on.",
          cost: "Less detail per frame. People who are small or far from the camera cover fewer pixels and are harder to detect.",
        },
        figure: {
          diagram: "gateway-tradeoff",
          label: "Input size trade-off",
          caption: "A smaller input is cheaper to process, but each person is described by fewer pixels.",
        },
      },
      {
        id: "result",
        label: "Result",
        paragraphs: [
          `YOLOv8 with ONNX Runtime ran at ${metricInText(m.gatewayFps)} on a Raspberry Pi 4 CPU at ${gatewayInputSize} input. The figure applies to that hardware and input size only.`,
        ],
        aside: {
          label: "Limitation",
          paragraphs: [
            "This is a throughput figure, not an accuracy one: I have no detection accuracy number to share. Centroid tracking can also confuse people who overlap or cross paths closely.",
          ],
        },
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function caseStudyPath(study: Pick<CaseStudy, "slug">): string {
  return `/work/${study.slug}/`;
}
