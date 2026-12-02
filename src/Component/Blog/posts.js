const blogPosts = [
  {
    slug: "resilient-airline-booking-integrations",
    category: "API design · Resilience",
    title: "Designing resilient airline booking integrations",
    summary:
      "A practical design for connecting a booking service to REST and SOAP providers, using Redis carefully and containing downstream failures.",
    tags: ["Node.js", "REST & SOAP", "Redis"],
    sections: [
      {
        heading: "Start with a clear integration boundary",
        paragraphs: [
          "A booking service should not spread provider-specific REST and SOAP details through every route handler. Put those details behind an adapter that translates internal requests into provider operations and normalizes responses back into the service domain.",
          "Keep the reservation system as the source of truth for booking mutations. The adapter boundary is also the right place to centralize timeouts, error mapping, and request tracing.",
        ],
        flow: ["Client", "Booking API", "Provider adapter", "Navitaire"],
      },
      {
        heading: "Use Redis for the reads that benefit",
        paragraphs: [
          "A cache-aside flow can reduce repeated provider calls: check Redis, fetch from the provider on a miss, then populate the cache with a bounded lifetime. Cache keys should include every input that changes the response, and TTLs should reflect how quickly that data becomes stale.",
          "Do not let a cache turn a successful booking write into a stale confirmation. Keep write operations on the authoritative path, and define invalidation or expiry for data affected by a booking.",
        ],
        points: [
          "Make cache misses an expected path that fetches and repopulates.",
          "Keep TTL and invalidation rules specific to the data being cached.",
          "Treat cache availability as an optimization, not a prerequisite for reaching the provider.",
        ],
      },
      {
        heading: "Contain failures instead of hiding them",
        paragraphs: [
          "If Redis is unavailable, a direct provider request can preserve service continuity, provided the provider path has its own timeout and capacity controls. Log the fallback and surface meaningful errors when the provider itself cannot respond.",
          "Retries should be bounded and used only when an operation is safe to repeat. A retry policy that ignores operation semantics can create duplicate work or amplify an outage.",
        ],
      },
      {
        heading: "Measure the full request path",
        paragraphs: [
          "Track cache hits and misses, provider latency, timeout and error rates, and fallback frequency. Correlate those measurements with a request identifier so an issue can be traced across the API, cache, and provider adapter.",
          "The goal is not just fewer provider calls: it is predictable booking behavior when a dependency slows down or fails.",
        ],
      },
    ],
    takeaway:
      "Keep provider-specific behavior behind an adapter, cache only data with an explicit freshness policy, and make every fallback observable.",
  },
  {
    slug: "large-file-downloads-with-constant-memory",
    category: "Backend systems · Streaming",
    title: "Designing large file downloads with constant memory",
    summary:
      "How Node.js streams, backpressure, authorization, and HTTP Range requests support secure and resumable downloads without buffering entire files.",
    tags: ["Node.js Streams", "HTTP Range", "Authentication"],
    sections: [
      {
        heading: "Stream from the source to the response",
        paragraphs: [
          "Reading a multi-gigabyte file into a single buffer makes memory usage scale with file size. A stream-based design moves bounded chunks through the pipeline, so each request uses a relatively steady amount of application memory.",
          "Backpressure is the flow-control mechanism: when the response consumer is slower than the source, the producer should slow down rather than continue accumulating chunks in memory.",
        ],
        flow: [
          "Authenticated request",
          "Authorization check",
          "Readable stream",
          "HTTP response",
        ],
      },
      {
        heading: "Make downloads resumable with byte ranges",
        paragraphs: [
          "A client can request a byte range to continue an interrupted transfer. Validate the requested range against the resource, stream only that segment, and return the appropriate partial-content metadata.",
          "A valid partial response uses HTTP 206 with a Content-Range header. Reject unsatisfiable ranges clearly rather than silently returning a different segment.",
        ],
        points: [
          "Support range requests without loading the complete resource.",
          "Keep range parsing and response headers consistent for every download.",
          "Test interrupted transfers and invalid ranges, not only successful full downloads.",
        ],
      },
      {
        heading: "Authorize before opening the stream",
        paragraphs: [
          "Authenticate the caller and verify access to the specific file before starting a transfer. Avoid exposing internal storage paths or treating a client-supplied identifier as proof of permission.",
          "Early authorization checks prevent unauthorized data from entering the response stream and make access decisions easier to audit.",
        ],
      },
      {
        heading: "Plan for concurrency and disconnects",
        paragraphs: [
          "Constant per-request memory helps concurrency, but bandwidth, open connections, and file descriptors still limit capacity. Apply sensible connection and timeout limits, and stop upstream work when a client disconnects.",
          "Monitor active streams, transfer failures, throughput, and resource usage. These signals show whether the system is limited by network capacity or by the application itself.",
        ],
      },
    ],
    takeaway:
      "Stream with backpressure, authorize before sending bytes, and treat HTTP Range as part of the API contract for reliable resumable downloads.",
  },
  {
    slug: "stateful-ai-code-review-pipeline",
    category: "AI systems · Workflow design",
    title: "A stateful design for an AI code-review agent",
    summary:
      "A staged LangGraph workflow that controls context size, validates findings against source code, and handles model failures explicitly.",
    tags: ["Python", "LangGraph", "AWS Bedrock"],
    sections: [
      {
        heading: "Turn a broad prompt into explicit stages",
        paragraphs: [
          "A code-review agent is easier to reason about as a workflow than as one large model call. Separate code collection, analysis, finding validation, and recommendation generation into named stages with explicit state passed between them.",
          "LangGraph can represent those stages and transitions, while LangChain can provide the model-call layer. The workflow can then retry or stop at a specific step instead of treating the whole review as an opaque response.",
        ],
        flow: [
          "Collect code",
          "Analyze",
          "Validate findings",
          "Recommend fixes",
        ],
      },
      {
        heading: "Send relevant context, not entire repositories",
        paragraphs: [
          "Large repository prompts increase token cost and latency while making important details harder to focus on. Select the code chunks relevant to the review task and preserve enough surrounding context for the model to reason about them.",
          "Context selection should be traceable: each finding needs to refer back to the supplied source rather than relying on unsupported assumptions about unseen files.",
        ],
      },
      {
        heading: "Validate the model output",
        paragraphs: [
          "Ask for structured output and validate its shape before presenting recommendations. Then check that each finding is supported by the source provided to the model. A well-formed answer is not automatically a correct answer.",
          "Keep severity, evidence, and suggested changes separate so reviewers can assess a finding without accepting an entire generated patch.",
        ],
        points: [
          "Reject malformed or incomplete responses.",
          "Check findings against the relevant source code.",
          "Present recommendations for developer review rather than applying them silently.",
        ],
      },
      {
        heading: "Design for model and service failures",
        paragraphs: [
          "Managed model access does not remove the need for timeouts, bounded retries, and clear failure states. Record which stage failed and return an actionable status instead of turning a timeout into an empty or success-shaped review.",
          "Structured prompts, output validation, and explicit failure handling make an agent more predictable and easier to operate.",
        ],
      },
    ],
    takeaway:
      "A dependable AI agent is a controlled workflow: minimize context, validate evidence, and make uncertainty and failures visible.",
  },
];

export default blogPosts;
