// // // "use client";

// // // import Image from "next/image";
// // // import { useState, useEffect } from "react";
// // // import { useRouter } from "next/navigation";

// // // import { cn } from "@/lib/utils";
// // // import { vapi } from "@/lib/vapi.sdk";
// // // import { interviewer } from "@/constants";
// // // import { createFeedback } from "@/lib/actions/general.action";

// // // enum CallStatus {
// // //   INACTIVE = "INACTIVE",
// // //   CONNECTING = "CONNECTING",
// // //   ACTIVE = "ACTIVE",
// // //   FINISHED = "FINISHED",
// // // }

// // // interface SavedMessage {
// // //   role: "user" | "system" | "assistant";
// // //   content: string;
// // // }

// // // const Agent = ({
// // //   userName,
// // //   userId,
// // //   interviewId,
// // //   feedbackId,
// // //   type,
// // //   questions,
// // // }: AgentProps) => {
// // //   const router = useRouter();
// // //   const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
// // //   const [messages, setMessages] = useState<SavedMessage[]>([]);
// // //   const [isSpeaking, setIsSpeaking] = useState(false);
// // //   const [lastMessage, setLastMessage] = useState<string>("");

// // //   useEffect(() => {
// // //     const onCallStart = () => {
// // //       setCallStatus(CallStatus.ACTIVE);
// // //     };

// // //     const onCallEnd = () => {
// // //       setCallStatus(CallStatus.FINISHED);
// // //     };

// // //     const onMessage = (message: Message) => {
// // //       if (message.type === "transcript" && message.transcriptType === "final") {
// // //         const newMessage = { role: message.role, content: message.transcript };
// // //         setMessages((prev) => [...prev, newMessage]);
// // //       }
// // //     };

// // //     const onSpeechStart = () => {
// // //       console.log("speech start");
// // //       setIsSpeaking(true);
// // //     };

// // //     const onSpeechEnd = () => {
// // //       console.log("speech end");
// // //       setIsSpeaking(false);
// // //     };

// // //     const onError = (error: Error) => {
// // //       console.log("Error:", error);
// // //     };

// // //     vapi.on("call-start", onCallStart);
// // //     vapi.on("call-end", onCallEnd);
// // //     vapi.on("message", onMessage);
// // //     vapi.on("speech-start", onSpeechStart);
// // //     vapi.on("speech-end", onSpeechEnd);
// // //     vapi.on("error", onError);

// // //     return () => {
// // //       vapi.off("call-start", onCallStart);
// // //       vapi.off("call-end", onCallEnd);
// // //       vapi.off("message", onMessage);
// // //       vapi.off("speech-start", onSpeechStart);
// // //       vapi.off("speech-end", onSpeechEnd);
// // //       vapi.off("error", onError);
// // //     };
// // //   }, []);

// // //   useEffect(() => {
// // //     if (messages.length > 0) {
// // //       setLastMessage(messages[messages.length - 1].content);
// // //     }

// // //     const handleGenerateFeedback = async (messages: SavedMessage[]) => {
// // //       console.log("handleGenerateFeedback");

// // //       const { success, feedbackId: id } = await createFeedback({
// // //         interviewId: interviewId!,
// // //         userId: userId!,
// // //         transcript: messages,
// // //         feedbackId,
// // //       });

// // //       if (success && id) {
// // //         router.push(`/interview/${interviewId}/feedback`);
// // //       } else {
// // //         console.log("Error saving feedback");
// // //         router.push("/");
// // //       }
// // //     };

// // //     if (callStatus === CallStatus.FINISHED) {
// // //       if (type === "generate") {
// // //         router.push("/");
// // //       } else {
// // //         handleGenerateFeedback(messages);
// // //       }
// // //     }
// // //   }, [messages, callStatus, feedbackId, interviewId, router, type, userId]);

// // //   const handleCall = async () => {
// // //     setCallStatus(CallStatus.CONNECTING);

// // //     if (type === "generate") {
// // //       await vapi.start(process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID!, {
// // //         variableValues: {
// // //           username: userName,
// // //           userid: userId,
// // //         },
// // //       });
// // //     } else {
// // //       let formattedQuestions = "";
// // //       if (questions) {
// // //         formattedQuestions = questions
// // //           .map((question) => `- ${question}`)
// // //           .join("\n");
// // //       }

// // //       await vapi.start(interviewer, {
// // //         variableValues: {
// // //           questions: formattedQuestions,
// // //         },
// // //       });
// // //     }
// // //   };

// // //   const handleDisconnect = () => {
// // //     setCallStatus(CallStatus.FINISHED);
// // //     vapi.stop();
// // //   };

// // //   return (
// // //     <>
// // //       <div className="call-view">
// // //         {/* AI Interviewer Card */}
// // //         <div className="card-interviewer">
// // //           <div className="avatar">
// // //             <Image
// // //               src="/ai-avatar.png"
// // //               alt="profile-image"
// // //               width={65}
// // //               height={54}
// // //               className="object-cover"
// // //             />
// // //             {isSpeaking && <span className="animate-speak" />}
// // //           </div>
// // //           <h3>AI Interviewer</h3>
// // //         </div>

// // //         {/* User Profile Card */}
// // //         <div className="card-border">
// // //           <div className="card-content">
// // //             <Image
// // //               src="/user-avatar.png"
// // //               alt="profile-image"
// // //               width={539}
// // //               height={539}
// // //               className="rounded-full object-cover size-[120px]"
// // //             />
// // //             <h3>{userName}</h3>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {messages.length > 0 && (
// // //         <div className="transcript-border">
// // //           <div className="transcript">
// // //             <p
// // //               key={lastMessage}
// // //               className={cn(
// // //                 "transition-opacity duration-500 opacity-0",
// // //                 "animate-fadeIn opacity-100"
// // //               )}
// // //             >
// // //               {lastMessage}
// // //             </p>
// // //           </div>
// // //         </div>
// // //       )}

// // //       <div className="w-full flex justify-center">
// // //         {callStatus !== "ACTIVE" ? (
// // //           <button className="relative btn-call" onClick={() => handleCall()}>
// // //             <span
// // //               className={cn(
// // //                 "absolute animate-ping rounded-full opacity-75",
// // //                 callStatus !== "CONNECTING" && "hidden"
// // //               )}
// // //             />

// // //             <span className="relative">
// // //               {callStatus === "INACTIVE" || callStatus === "FINISHED"
// // //                 ? "Call"
// // //                 : ". . ."}
// // //             </span>
// // //           </button>
// // //         ) : (
// // //           <button className="btn-disconnect" onClick={() => handleDisconnect()}>
// // //             End
// // //           </button>
// // //         )}
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // export default Agent;
// "use client";

// import Image from "next/image";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";

// import { cn } from "@/lib/utils";
// import { vapi } from "@/lib/vapi.sdk";
// import { createFeedback } from "@/lib/actions/general.action";

// // Add this interface for your props
// interface AgentProps {
//   userName: string;
//   userId: string;
//   interviewId?: string;
//   feedbackId?: string;
//   type: "generate" | "interview";
//   questions?: string[];
// }

// // Add this interface for messages
// interface Message {
//   type: string;
//   transcriptType?: string;
//   role: "user" | "system" | "assistant";
//   transcript: string;
// }

// enum CallStatus {
//   INACTIVE = "INACTIVE",
//   CONNECTING = "CONNECTING",
//   ACTIVE = "ACTIVE",
//   FINISHED = "FINISHED",
// }

// interface SavedMessage {
//   role: "user" | "system" | "assistant";
//   content: string;
// }

// // Your VAPI credentials
// const ASSISTANT_ID = "adb49ee7-bca8-4cfb-bb20-d17342269633";
// const PUBLIC_API_KEY = "a886e183-cc6f-4521-8394-ea95ea94f04a";

// const Agent = ({
//   userName,
//   userId,
//   interviewId,
//   feedbackId,
//   type,
//   questions,
// }: AgentProps) => {
//   const router = useRouter();
//   const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
//   const [messages, setMessages] = useState<SavedMessage[]>([]);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [lastMessage, setLastMessage] = useState<string>("");

//   useEffect(() => {
//     const onCallStart = () => {
//       setCallStatus(CallStatus.ACTIVE);
//     };

//     const onCallEnd = () => {
//       setCallStatus(CallStatus.FINISHED);
//     };

//     const onMessage = (message: Message) => {
//       if (message.type === "transcript" && message.transcriptType === "final") {
//         const newMessage = { role: message.role, content: message.transcript };
//         setMessages((prev) => [...prev, newMessage]);
//       }
//     };

//     const onSpeechStart = () => {
//       console.log("speech start");
//       setIsSpeaking(true);
//     };

//     const onSpeechEnd = () => {
//       console.log("speech end");
//       setIsSpeaking(false);
//     };

//     const onError = (error: Error) => {
//       console.log("Error:", error);
//     };

//     vapi.on("call-start", onCallStart);
//     vapi.on("call-end", onCallEnd);
//     vapi.on("message", onMessage);
//     vapi.on("speech-start", onSpeechStart);
//     vapi.on("speech-end", onSpeechEnd);
//     vapi.on("error", onError);

//     return () => {
//       vapi.off("call-start", onCallStart);
//       vapi.off("call-end", onCallEnd);
//       vapi.off("message", onMessage);
//       vapi.off("speech-start", onSpeechStart);
//       vapi.off("speech-end", onSpeechEnd);
//       vapi.off("error", onError);
//     };
//   }, []);

//   useEffect(() => {
//     if (messages.length > 0) {
//       setLastMessage(messages[messages.length - 1].content);
//     }

//     const handleGenerateFeedback = async (messages: SavedMessage[]) => {
//       console.log("handleGenerateFeedback");

//       const { success, feedbackId: id } = await createFeedback({
//         interviewId: interviewId!,
//         userId: userId!,
//         transcript: messages,
//         feedbackId,
//       });

//       if (success && id) {
//         router.push(`/interview/${interviewId}/feedback`);
//       } else {
//         console.log("Error saving feedback");
//         router.push("/");
//       }
//     };

//     if (callStatus === CallStatus.FINISHED) {
//       if (type === "generate") {
//         router.push("/");
//       } else {
//         handleGenerateFeedback(messages);
//       }
//     }
//   }, [messages, callStatus, feedbackId, interviewId, router, type, userId]);

//   // ✅ FIXED: Updated handleCall function to use your VAPI assistant
//   const handleCall = async () => {
//     setCallStatus(CallStatus.CONNECTING);

//     try {
//       if (type === "generate") {
//         // For generate type, use your assistant with user context
//         await vapi.start({
//           assistantId: ASSISTANT_ID,
//           variableValues: {
//             username: userName,
//             userid: userId,
//           },
//         });
//       } else {
//         // For interview type, use your assistant with questions
//         let formattedQuestions = "";
//         if (questions) {
//           formattedQuestions = questions
//             .map((question) => `- ${question}`)
//             .join("\n");
//         }

//         await vapi.start({
//           assistantId: ASSISTANT_ID,
//           variableValues: {
//             questions: formattedQuestions,
//             username: userName,
//             userid: userId,
//           },
//         });
//       }
//     } catch (error) {
//       console.error("Error starting call:", error);
//       setCallStatus(CallStatus.INACTIVE);
//       // Optionally show error to user
//       alert("Failed to start interview. Please try again.");
//     }
//   };

//   const handleDisconnect = () => {
//     setCallStatus(CallStatus.FINISHED);
//     vapi.stop();
//   };

//   return (
//     <>
//       <div className="call-view">
//         {/* AI Interviewer Card */}
//         <div className="card-interviewer">
//           <div className="avatar">
//             <Image
//               src="/ai-avatar.png"
//               alt="profile-image"
//               width={65}
//               height={54}
//               className="object-cover"
//             />
//             {isSpeaking && <span className="animate-speak" />}
//           </div>
//           <h3>AI Interviewer</h3>
//         </div>

//         {/* User Profile Card */}
//         <div className="card-border">
//           <div className="card-content">
//             <Image
//               src="/user-avatar.png"
//               alt="profile-image"
//               width={539}
//               height={539}
//               className="rounded-full object-cover size-[120px]"
//             />
//             <h3>{userName}</h3>
//           </div>
//         </div>
//       </div>

//       {messages.length > 0 && (
//         <div className="transcript-border">
//           <div className="transcript">
//             <p
//               key={lastMessage}
//               className={cn(
//                 "transition-opacity duration-500 opacity-0",
//                 "animate-fadeIn opacity-100"
//               )}
//             >
//               {lastMessage}
//             </p>
//           </div>
//         </div>
//       )}

//       <div className="w-full flex justify-center">
//         {callStatus !== "ACTIVE" ? (
//           <button className="relative btn-call" onClick={() => handleCall()}>
//             <span
//               className={cn(
//                 "absolute animate-ping rounded-full opacity-75",
//                 callStatus !== "CONNECTING" && "hidden"
//               )}
//             />

//             <span className="relative">
//               {callStatus === "INACTIVE" || callStatus === "FINISHED"
//                 ? "Call"
//                 : ". . ."}
//             </span>
//           </button>
//         ) : (
//           <button className="btn-disconnect" onClick={() => handleDisconnect()}>
//             End
//           </button>
//         )}
//       </div>
//     </>
//   );
// };

// export default Agent;
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { vapi } from "@/lib/vapi.sdk";
import { createFeedback } from "@/lib/actions/general.action";

interface AgentProps {
  userName: string;
  userId: string;
  interviewId?: string;
  feedbackId?: string;
  type: "generate" | "interview";
  questions?: string[];
}

interface Message {
  type: string;
  transcriptType?: string;
  role: "user" | "system" | "assistant";
  transcript: string;
  message?: string;
}

enum CallStatus {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING", 
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

interface SavedMessage {
  role: "user" | "system" | "assistant";
  content: string;
}

// Your VAPI assistant ID
const ASSISTANT_ID = "adb49ee7-bca8-4cfb-bb20-d17342269633";

const Agent = ({
  userName,
  userId,
  interviewId,
  feedbackId,
  type,
  questions,
}: AgentProps) => {
  const router = useRouter();
  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastMessage, setLastMessage] = useState<string>("");

  useEffect(() => {
    const onCallStart = () => {
      console.log("✅ Call started successfully");
      setCallStatus(CallStatus.ACTIVE);
    };

    const onCallEnd = () => {
      console.log("📞 Call ended");
      setCallStatus(CallStatus.FINISHED);
    };

    const onMessage = (message: Message) => {
      console.log("📨 Received message:", message);
      
      // Handle transcript messages
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = { 
          role: message.role, 
          content: message.transcript 
        };
        setMessages((prev) => [...prev, newMessage]);
      }
      
      // Handle assistant messages
      if (message.type === "function-call" || message.role === "assistant") {
        const content = message.transcript || message.message || "";
        if (content) {
          const newMessage = { 
            role: "assistant" as const, 
            content 
          };
          setMessages((prev) => [...prev, newMessage]);
        }
      }
    };

    const onSpeechStart = () => {
      console.log("🎤 User speech started");
      setIsSpeaking(true);
    };

    const onSpeechEnd = () => {
      console.log("🔇 User speech ended");
      setIsSpeaking(false);
    };

    const onError = (error: any) => {
      console.error("❌ VAPI Error:", error);
      setCallStatus(CallStatus.INACTIVE);
      
      let errorMessage = "Interview failed to start.";
      
      if (error?.message?.includes("Assistant not found") || error?.status === 404) {
        errorMessage = "Assistant configuration error. Please contact support.";
      } else if (error?.message?.includes("Invalid API key") || error?.status === 401) {
        errorMessage = "Authentication error. Please contact support.";
      } else if (error?.message?.includes("Microphone")) {
        errorMessage = "Microphone permission required. Please allow microphone access.";
      } else if (error?.status === 400) {
        errorMessage = "Invalid request configuration. Please try again.";
      }
      
      alert(errorMessage);
    };

    // Register event listeners
    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("error", onError);

    // Cleanup function
    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
      vapi.off("error", onError);
    };
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      setLastMessage(messages[messages.length - 1].content);
    }

    const handleGenerateFeedback = async (messages: SavedMessage[]) => {
      console.log("🔄 Generating feedback for interview");

      try {
        const { success, feedbackId: id } = await createFeedback({
          interviewId: interviewId!,
          userId: userId!,
          transcript: messages,
          feedbackId,
        });

        if (success && id) {
          router.push(`/interview/${interviewId}/feedback`);
        } else {
          console.error("Failed to save feedback");
          router.push("/");
        }
      } catch (error) {
        console.error("Error creating feedback:", error);
        router.push("/");
      }
    };

    if (callStatus === CallStatus.FINISHED && messages.length > 0) {
      if (type === "generate") {
        router.push("/");
      } else if (interviewId) {
        handleGenerateFeedback(messages);
      }
    }
  }, [messages, callStatus, feedbackId, interviewId, router, type, userId]);

  // FIXED: Simplified call handler with debugging
  const handleCall = async () => {
    setCallStatus(CallStatus.CONNECTING);
    console.log("🚀 Starting interview...", { type, userName, userId });

    try {
      // Step 1: Try with minimal configuration first
      console.log("🔍 Attempting with minimal config...");
      
      const result = await vapi.start({
        assistantId: ASSISTANT_ID
      });
      
      console.log("✅ VAPI call initiated successfully", result);
      
    } catch (error: any) {
      console.error("❌ Failed to start VAPI call:", error);
      console.log("Error details:", {
        message: error?.message,
        status: error?.status,
        type: error?.type,
        stage: error?.stage,
        context: error?.context,
        response: error?.error
      });
      
      setCallStatus(CallStatus.INACTIVE);
      
      // Enhanced error handling with more specific checks
      let errorMessage = "Failed to start interview. ";
      
      if (error?.type === 'start-method-error') {
        if (error?.error?.status === 400) {
          errorMessage += "Bad request - please check assistant configuration.";
        } else if (error?.error?.status === 401) {
          errorMessage += "Authentication failed - please check your API key.";
        } else if (error?.error?.status === 404) {
          errorMessage += "Assistant not found - please verify the assistant ID.";
        } else if (error?.type === 'cors') {
          errorMessage += "CORS error - please check your domain configuration in VAPI dashboard.";
        } else {
          errorMessage += `API Error (${error?.error?.status || 'Unknown'}): ${error?.message || 'Unknown error'}`;
        }
      } else if (error?.message?.includes("Microphone")) {
        errorMessage += "Please allow microphone access and try again.";
      } else {
        errorMessage += "Unknown error occurred. Please try again.";
      }
      
      alert(errorMessage);
      
      // Additional debugging info
      console.log("🔧 Debugging info:");
      console.log("- Assistant ID:", ASSISTANT_ID);
      console.log("- API Key (first 10 chars):", PUBLIC_KEY?.substring(0, 10) + "...");
      console.log("- Current URL:", window.location.origin);
    }
  };

  const handleDisconnect = () => {
    console.log("🔌 Disconnecting call");
    try {
      vapi.stop();
      setCallStatus(CallStatus.FINISHED);
    } catch (error) {
      console.error("Error stopping call:", error);
      setCallStatus(CallStatus.FINISHED);
    }
  };

  return (
    <>
      <div className="call-view">
        {/* AI Interviewer Card */}
        <div className="card-interviewer">
          <div className="avatar">
            <Image
              src="/ai-avatar.png"
              alt="AI Interviewer"
              width={65}
              height={54}
              className="object-cover"
            />
            {callStatus === CallStatus.ACTIVE && (
              <span className="animate-speak" />
            )}
          </div>
          <h3>AI Interviewer</h3>
          <p className="text-sm text-gray-500 mt-1">
            {callStatus === CallStatus.ACTIVE ? "Speaking..." : 
             callStatus === CallStatus.CONNECTING ? "Connecting..." : "Ready"}
          </p>
        </div>

        {/* User Profile Card */}
        <div className="card-border">
          <div className="card-content">
            <Image
              src="/user-avatar.png"
              alt="User Profile"
              width={120}
              height={120}
              className="rounded-full object-cover size-[120px]"
            />
            <h3>{userName}</h3>
            <p className="text-sm text-gray-500">
              {type === "generate" ? "Question Generation" : "Mock Interview"}
            </p>
          </div>
        </div>
      </div>

      {/* Transcript Display */}
      {messages.length > 0 && (
        <div className="transcript-border">
          <div className="transcript">
            <div className="max-h-32 overflow-y-auto space-y-2">
              {messages.slice(-3).map((msg, index) => (
                <p
                  key={`${msg.content}-${index}`}
                  className="transition-opacity duration-500 opacity-100"
                >
                  <strong className={msg.role === "assistant" ? "text-blue-600" : "text-green-600"}>
                    {msg.role === "assistant" ? "AI: " : "You: "}
                  </strong>
                  {msg.content}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Call Button */}
      <div className="w-full flex justify-center">
        {callStatus !== CallStatus.ACTIVE ? (
          <button 
            className="relative btn-call" 
            onClick={handleCall}
            disabled={callStatus === CallStatus.CONNECTING}
          >
            <span
              className={cn(
                "absolute animate-ping rounded-full opacity-75",
                callStatus !== CallStatus.CONNECTING && "hidden"
              )}
            />

            <span className="relative">
              {callStatus === CallStatus.CONNECTING
                ? "Connecting..."
                : callStatus === CallStatus.FINISHED
                ? "Start New Interview"
                : "Start Interview"}
            </span>
          </button>
        ) : (
          <button className="btn-disconnect" onClick={handleDisconnect}>
            End Interview
          </button>
        )}
      </div>

      {/* Status Indicator */}
      <div className="text-center mt-4">
        <span className={cn(
          "inline-block px-3 py-1 rounded-full text-sm",
          callStatus === CallStatus.ACTIVE && "bg-green-100 text-green-800",
          callStatus === CallStatus.CONNECTING && "bg-yellow-100 text-yellow-800",
          callStatus === CallStatus.INACTIVE && "bg-gray-100 text-gray-800",
          callStatus === CallStatus.FINISHED && "bg-blue-100 text-blue-800"
        )}>
          {callStatus === CallStatus.ACTIVE && "🟢 Interview Active"}
          {callStatus === CallStatus.CONNECTING && "🟡 Connecting..."}
          {callStatus === CallStatus.INACTIVE && "⚪ Ready to Start"}
          {callStatus === CallStatus.FINISHED && "🔵 Interview Complete"}
        </span>
      </div>
    </>
  );
};

export default Agent;