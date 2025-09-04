// // // import Vapi from "@vapi-ai/web";

// // // export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN!);
// // // /lib/vapi.sdk.ts
// // import Vapi from '@vapi-ai/web';

// // // Your VAPI Public API Key
// // const PUBLIC_API_KEY = "a886e183-cc6f-4521-8394-ea95ea94f04a";

// // // Initialize VAPI instance
// // export const vapi = new Vapi(PUBLIC_API_KEY);

// // // Optional: Add global error handling
// // vapi.on('error', (error) => {
// //   console.error('VAPI Global Error:', error);
// // });

// // vapi.on('call-start', () => {
// //   console.log('VAPI Call Started');
// // });

// // vapi.on('call-end', () => {
// //   console.log('VAPI Call Ended');
// // });

// // export default vapi;
// // lib/vapi.sdk.ts - Correct setup for @vapi-ai/web v2.3.10

// import Vapi from "@vapi-ai/web";

// // Your VAPI credentials
// const PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_KEY || "a886e183-cc6f-4521-8394-ea95ea94f04a";

// // ✅ CORRECT: Initialize VAPI v2.3.10 with proper syntax
// export const vapi = new Vapi(PUBLIC_KEY);

// // Event handlers setup
// vapi.on("error", (error: any) => {
//   console.error("VAPI Error:", error);
// });

// vapi.on("call-start", () => {
//   console.log("✅ VAPI call started");
// });

// vapi.on("call-end", () => {
//   console.log("📞 VAPI call ended");
// });

// vapi.on("speech-start", () => {
//   console.log("🎤 Speech started");
// });

// vapi.on("speech-end", () => {
//   console.log("🔇 Speech ended");
// });

// vapi.on("message", (message: any) => {
//   console.log("💬 Message:", message);
// });

// export default vapi;
import Vapi from "@vapi-ai/web";

// Your VAPI credentials
const PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_KEY || "a886e183-cc6f-4521-8394-ea95ea94f04a";

console.log("🔑 VAPI SDK Initialization:", {
  publicKey: PUBLIC_KEY ? `${PUBLIC_KEY.substring(0, 10)}...` : "Missing",
  keyLength: PUBLIC_KEY?.length || 0
});

// ✅ CORRECT: Initialize VAPI v2.3.10 with proper syntax
export const vapi = new Vapi(PUBLIC_KEY);

// Add debugging for VAPI instance
console.log("📡 VAPI Instance created:", typeof vapi);

// Event handlers setup with enhanced debugging
vapi.on("error", (error: any) => {
  console.error("🚨 VAPI Error Details:", {
    error,
    type: error?.type,
    stage: error?.stage,
    message: error?.message,
    status: error?.error?.status,
    context: error?.context,
    timestamp: new Date().toISOString()
  });
});

vapi.on("call-start", () => {
  console.log("✅ VAPI call started successfully at", new Date().toISOString());
});

vapi.on("call-end", () => {
  console.log("📞 VAPI call ended at", new Date().toISOString());
});

vapi.on("speech-start", () => {
  console.log("🎤 Speech started at", new Date().toISOString());
});

vapi.on("speech-end", () => {
  console.log("🔇 Speech ended at", new Date().toISOString());
});

vapi.on("message", (message: any) => {
  console.log("💬 VAPI Message received:", {
    type: message?.type,
    role: message?.role,
    content: message?.transcript || message?.message,
    timestamp: new Date().toISOString()
  });
});

// Add connection state monitoring
vapi.on("call-start", () => {
  console.log("📡 Connection established");
});

vapi.on("call-end", () => {
  console.log("📡 Connection terminated");
});

export default vapi;