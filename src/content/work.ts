import { faceTestMachine, gatewayInputSize, metricInText, metrics } from "./metrics";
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

export const workIntro = `Three systems I built as a ${employer.role} at ${employer.name}, ${employer.period}.`;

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
      question: "What happens when images arrive faster than the model can process them?",
      answer: "I queued inference jobs so the app could finish uploading without waiting for a match. Workers process the backlog and send results by callback. A busy queue can still delay the result.",
      linkLabel: "See how Face AI handles uploads",
      metricContext: "Model inference only, on a desktop CPU; excludes queueing, search and callback delivery.",
      tools: ["FastAPI", "InsightFace", "ONNX Runtime", "pgvector", "RabbitMQ", "Docker Compose"],
      figure: {
        diagram: "face-scope",
        label: "Organization-scoped search",
        caption: "Each worker searches only the requesting organization’s enrolled faces.",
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
    lead: "I designed, built and deployed Face AI so applications could enroll people and identify them in new images. I moved inference outside the upload request and limited each search to the requesting organization’s enrollments.",
    sections: [
      {
        id: "how-it-works",
        label: "How it works",
        paragraphs: [
          "For SFTP uploads, SFTPGo receives the image and MinIO stores it. RabbitMQ queues a processing job. A worker runs InsightFace models with ONNX Runtime and searches the organization’s enrolled face embeddings using PostgreSQL and pgvector.",
          "Cameras track each person before sending an image, which avoids duplicates. The platform also manages enrollments and tracks a processing status for every image.",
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
        heading: "Why I queued inference",
        paragraphs: [
          "The application finishes its upload without waiting for inference, then checks the job status or receives a callback.",
        ],
        tradeoff: {
          gain: "When uploads arrive in bursts, jobs can wait until a worker is available.",
          cost: "A busy queue adds delay. Clients using callbacks need an endpoint and a way to match each result to its request.",
        },
      },
      {
        id: "reliability",
        label: "Reliability",
        paragraphs: [
          "Jobs survive a worker failure, failed callbacks are retried, and I cut the delay in fetching new images by changing how they reach the API.",
        ],
      },
      {
        id: "search-scope",
        label: "Search scope",
        heading: "Why search scope matters",
        paragraphs: [
          "A face is compared only with faces enrolled by the organization that made the request, so a match cannot come from another organization’s data.",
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
          `Model inference averaged ${metricInText(m.faceInference)} on ${faceTestMachine}. End-to-end time also includes storage, queueing, search and callback delivery. The average does not show how long slower requests took.`,
        ],
      },
    ],
    lab: {
      id: "queue",
      heading: "Send it a burst of images",
      intro: "Change how the images arrive and how many workers there are, then see who ends up waiting.",
      assumptions: `Every job takes the measured ${metricInText(m.faceInference)} average, and adding workers does not slow the others down, which shared hardware would not guarantee. Storage, search and callback time are left out.`,
      linkLabel: "Try the queue",
    },
  },
  {
    slug: "video-evidence-capture",
    index: "02",
    name: "Order Recorder",
    descriptor: "Video evidence capture",
    metricKeys: ["recorderInstallations", "recorderDaily"],
    home: {
      question: "Where does the footage go when network storage goes offline?",
      answer: "I made the recorder save clips locally while disk space is available. When network storage returns, it syncs the clips. The camera’s SD card keeps its own recording as a backup.",
      linkLabel: "See how Order Recorder recovers",
      metricContext: "Reported usage during the project, not a tested capacity.",
      tools: ["FFmpeg", "RTSP", "GPIO", "REST APIs"],
      figure: {
        diagram: "recorder-fallback",
        label: "Storage fallback",
        caption: "Clips stay on local disk until network storage returns.",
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
          "Footage is recorded in segments to avoid losing clips, and the camera also records to its own SD card.",
        ],
        tradeoff: {
          gain: "Recording can continue during a network storage outage while local disk space is available.",
          cost: "Until synchronization finishes, those clips are not on network storage. If the device fails, they have to be retrieved from the SD card.",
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
          `At the time of this work, the system supported ${metricInText(m.recorderInstallations)} and handled ${metricInText(m.recorderDaily)}. These figures describe observed use.`,
        ],
        aside: {
          label: "Limitation",
          paragraphs: [
            "Local fallback narrows the window for losing footage but does not close it. Local disk space is finite, and a device that fails before synchronizing takes its unsynchronized clips with it. I can still retrieve that footage from the camera’s SD card, for as long as the card keeps it.",
          ],
        },
      },
    ],
    lab: {
      id: "storage",
      heading: "Take the network away",
      intro: "Set how long network storage is offline and how much the device can hold. Then see which clips survive.",
      assumptions: "One clip is recorded per step, and two local clips synchronize per step once the network returns. If the device fails, a replacement carries on recording. The SD card keeps everything here; a real one has limited space. These are example settings, not measurements of Order Recorder.",
      linkLabel: "Try an outage",
    },
  },
  {
    slug: "edge-video-analytics",
    index: "03",
    name: "AI Gateway",
    descriptor: "Edge video analytics",
    metricKeys: ["gatewayFps"],
    home: {
      question: "Can a Raspberry Pi count people without a dedicated GPU?",
      answer: "I ran YOLOv8 on the Pi’s CPU and tracked people as they crossed a line. Smaller frames let the detector run more often, at the cost of detail for distant people.",
      linkLabel: "See how AI Gateway balances speed and detail",
      metricContext: "Processing throughput, not detection accuracy.",
      tools: ["YOLOv8", "ONNX Runtime", "FastAPI", "React", "Redis", "Raspberry Pi 4"],
      figure: {
        diagram: "gateway-tradeoff",
        label: "Input size trade-off",
        caption: "Smaller frames cost less to process but retain less detail.",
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
          `Input resolution sets the cost of every frame. A smaller input gives the model fewer pixels to process, so each frame finishes sooner. Centroid tracking matches people between consecutive frames, so it needs frames to arrive often. I started from the camera’s default size and reduced it to ${gatewayInputSize} to keep the frame rate up.`,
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
    lab: {
      id: "tracking",
      heading: "Slow the camera down",
      intro: "This runs a real centroid tracker in your browser. Lower the frame rate and watch when it starts losing people.",
      assumptions: "The people are invented and detection is perfect, so only the tracking is being tested. The speeds and the match limit are example settings, not AI Gateway’s, and the counts say nothing about its accuracy.",
      linkLabel: "Try the tracker",
    },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function caseStudyPath(study: Pick<CaseStudy, "slug">): string {
  return `/work/${study.slug}/`;
}

/** In-page anchor of the simulation on every case study. */
export const LAB_ANCHOR = "try-it";

export function labPath(study: Pick<CaseStudy, "slug">): string {
  return `${caseStudyPath(study)}#${LAB_ANCHOR}`;
}
