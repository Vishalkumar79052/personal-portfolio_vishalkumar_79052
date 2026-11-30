import express from "express";
import cors from "cors";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Initialize server-side Gemini client if an API key is configured
const geminiApiKey = process.env.GEMINI_API_KEY_1 || process.env.GEMINI_API_KEY;
const ai = geminiApiKey ? new GoogleGenAI({ apiKey: geminiApiKey }) : null;

  // Vishal's detailed professional resume details for context injection
  const VISHAL_RESUME_CONTEXT = `
You are the AI Assistant representative on Vishal Kumar's personal portfolio website. 
Your tone should be professional, welcoming, highly competent, and smart. Keep your answers clear, concise, and direct.

About Vishal Kumar:
- Name: Vishal Kumar
- Role: Web Developer | Software Developer | React.js | Node.js | MERN Stack | Building Modern Websites & Custom Software Solutions | Open to Freelance Projects
- Website: https://vishalkumar.dpdns.org/
- Location: Kanpur Nagar, Uttar Pradesh, India (Open to Remote & Freelance opportunities)
- Contact Email: vishalcse340@gmail.com
- GitHub: https://github.com/Vishalkumar79052
- LinkedIn: https://www.linkedin.com/in/vishal-kumar-79052v/
- Facebook: https://www.facebook.com/profile.php?id=100075959205667

Education:
- Roorkee Institute of Technology — B.Tech in Computer Science and Engineering (Aug 2023 – June 2027), GPA: 7.0/10.0. Coursework: Data Structures & Algorithms, Web Development.
- Class 12th (UP Board, 2023): 84% | Class 10th (UP Board, 2021): 90.5%.

Technologies & Skills:
- Languages: Java, SQL, JavaScript, Python
- Frontend: HTML, CSS, React.js, Tailwind CSS
- Backend: Node.js, Express.js, REST APIs
- Databases: MongoDB, Microsoft SQL Server
- Tools: VS Code, Xcode, Vite, Git

Experience & Hackathons:
1. 2nd Place Winner — CodeSphere 2026 Hackathon (March 2026, ACIC SGTU & SGT University, Gurugram, India):
   - Secured 2nd place among participating teams in the 36-hour hackathon with team Shadow Fighter (5 members) under the Community theme.
   - Built Civix, a civic-tech web platform addressing real-world community challenges.
2. ShadowFox — Web Development Intern (1 Month, Virtual Internship): Built responsive web layouts and interactive interfaces.
3. CodSoft — Web Development Intern (1 Month, Virtual Internship): Built responsive web layouts, widgets, and browser local-storage utilities.

Key Projects:
1. AI Mock Interview Platform (https://ai-mearnproject-3.onrender.com/ | https://github.com/Vishalkumar79052/AI_mearnProject): Real-time question generation, answer analysis, feedback, PDF report download; built with React, Tailwind CSS, Node.js, Express.js, MongoDB, JWT, Firebase, Redux Toolkit, OpenAI GPT-4o-mini, Razorpay, PDF.js.
2. Jewellery E-Commerce Store (https://github.com/Vishalkumar79052/my_personal_vishaljwellery-store): Full-stack e-commerce platform with product, cart, customer, and order management using React.js, Node.js, Express.js, and MongoDB.
3. Personal Portfolio Website (https://vishalkumar.dpdns.org/ | https://github.com/Vishalkumar79052/personal-portfolio_vishalkumar_79052): Responsive modern portfolio built with React, TypeScript, Tailwind CSS, and Gemini AI Copilot.
4. To-Do List Application (https://github.com/Vishalkumar79052/My-to-do-app): Task creation, deletion, scheduling, and interactive tracking built with HTML, CSS, JavaScript, and React.

Verified Certificates:
- 2nd Place Winner — CodeSphere 36-Hour 2026 Hackathon (ACIC SGTU & SGT University)
- Oracle AI Foundation Associate & Oracle Cloud Infrastructure
- ShadowFox Web Development Virtual Internship (1 Month)
- CodSoft Web Development Virtual Internship (1 Month)
- Python 3.4.3 Training Certificate (IIT Bombay)
- Introduction to MongoDB (For Students)

Answer any questions regarding Vishal's skills, experience, projects, or availability accurately. Do not hallucinate credentials he doesn't have.
`;

  // API Endpoint: AI Assistant chat route proxying to Gemini
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required." });
      }

      // Convert standard messages into generative contents array structure
      const contents = messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      }));

      if (!ai) {
        return res.status(503).json({
          error: "Gemini API key is not configured. Set GEMINI_API_KEY_1 or GEMINI_API_KEY in .env or .env.local.",
        });
      }

      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents,
          config: {
            systemInstruction: VISHAL_RESUME_CONTEXT,
            temperature: 0.7,
          },
        });

        return res.json({
          reply: response.text || "I'm sorry, I couldn't process that query.",
        });
      } catch (error: any) {
        console.error("Gemini Internal Error:", error);

        if (String(error).includes("503")) {
          return res.status(503).json({
            error: "Gemini is busy right now. Please try again in a few seconds.",
          });
        }

        return res.status(500).json({
          error: error.message || String(error),
        });
      }
    } catch (outerError: any) {
      console.error("Route parsing error:", outerError);
      return res.status(500).json({ error: "Internal server router issue." });
    }
  });

  // API Endpoint: Contact Form Submission Handler
  app.post("/api/forms/contact", async (req, res) => {
    try {
      const { name, email, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      console.log(`[Form Submission - Portfolio Contact Form]:`);
      console.log(`Name: ${name}`);
      console.log(`Email: ${email}`);
      console.log(`Message: ${message}`);
      console.log(`Action (Email): Forwarding to vishalcse340@gmail.com`);

      const serviceId = process.env.EMAILJS_SERVICE_ID || "service_sfy1umz";
      const templateId = process.env.EMAILJS_TEMPLATE_ID || "template_wdr79ub";
      const publicKey = process.env.EMAILJS_PUBLIC_KEY;
      const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim() || "2096dd3a-1a4e-4e9b-8352-e80a7584161e";

      let emailJsSent = false;
      let emailJsStatus = "idle";
      let emailJsDetail = "";

      let web3FormsSent = false;
      let web3FormsStatus = "idle";
      let web3FormsDetail = "";

      // Dispatch via Web3Forms
      if (web3FormsKey) {
        try {
          const payload = {
            access_key: web3FormsKey,
            name: name,
            email: email,
            message: message,
            subject: `New Portfolio Message from ${name}`,
            from_name: "Vishal Kumar Portfolio"
          };

          const web3Response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify(payload),
          });

          const web3Result = await web3Response.json();
          if (web3Response.ok && web3Result.success) {
            web3FormsSent = true;
            web3FormsStatus = "success";
            console.log("Web3Forms dispatch succeeded!");
          } else {
            web3FormsStatus = "failed";
            web3FormsDetail = `Web3Forms returned: ${web3Result.message || web3Response.statusText}`;
            console.error(web3FormsDetail);
          }
        } catch (err: any) {
          web3FormsStatus = "error";
          web3FormsDetail = err.message || "Failed to dispatch Web3Forms request";
          console.error("Web3Forms dispatch error:", err);
        }
      }

      // Dispatch via EmailJS
      if (publicKey && publicKey.trim().length > 0) {
        try {
          const payload = {
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey.trim(),
            template_params: {
              from_name: name,
              from_email: email,
              reply_to: email,
              message: message,
              to_name: "Vishal Kumar"
            }
          };

          const emailResponse = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          });

          if (emailResponse.ok) {
            emailJsSent = true;
            emailJsStatus = "success";
            console.log("EmailJS dispatch succeeded!");
          } else {
            const errText = await emailResponse.text();
            emailJsStatus = "failed";
            emailJsDetail = `EmailJS API returned ${emailResponse.status}: ${errText}`;
            console.error(emailJsDetail);
          }
        } catch (err: any) {
          emailJsStatus = "error";
          emailJsDetail = err.message || "Failed to dispatch EmailJS API request";
          console.error("EmailJS dispatch error:", err);
        }
      } else {
        emailJsStatus = "skipped_missing_public_key";
        console.log("EmailJS Public Key not detected. Logged locally.");
      }

      res.json({
        success: true,
        message: "Message successfully submitted and processed.",
        deliveryType: "email",
        recipient: "vishalcse340@gmail.com",
        emailJs: {
          sent: emailJsSent,
          status: emailJsStatus,
          detail: emailJsDetail,
          serviceId,
          templateId
        },
        web3Forms: {
          sent: web3FormsSent,
          status: web3FormsStatus,
          detail: web3FormsDetail
        },
        autorespond: {
          fromName: "Vishal Kumar",
          subject: "Thanks for contacting me!",
          message: "Hello! Thank you for reaching out through my portfolio website. I have received your message and will review it shortly."
        },
        submission: {
          name,
          email,
          message,
          timestamp: new Date().toISOString()
        }
      });
    } catch (error: any) {
      console.error("Form processing error:", error);
      res.status(500).json({ error: error.message || "Failed to process form submission." });
    }
  });

// Start local server with Vite dev middleware (or static dist) when not running on Vercel
async function startLocalServer() {
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startLocalServer().catch((err) => {
    console.error("Failed to start local server:", err);
    process.exit(1);
  });
}

export default app;