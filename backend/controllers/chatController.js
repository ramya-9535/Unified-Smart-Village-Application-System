import { Ollama } from 'ollama'; 
const ollama = new Ollama(); 

export const chatBot = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message || message.trim() === "") {
            return res.status(400).json({ reply: "⚠️ Please enter a valid message." });
        }
        const completion = await ollama.chat({
            model: "llama3:8b", 
            messages: [
               
                { role: "system", content: "You are a helpful AI assistant. Give short bullet-like responses. Max 5 points. Do not use markdown bullet characters (* or -)." },
                { role: "user", content: message },
            ],
          
            stream: false, 
        });

        
        const replyText = completion.message.content || "⚠️ No response from local AI";
        

const cleanReply = replyText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line)
    
    .map((line) => {
       
        let cleanLine = line.replace(/^\d+\.\s+/, ""); 
        
        
        cleanLine = cleanLine.replace(/^[\*\-•\s]+/, ""); 
    
        return `<p>• ${cleanLine.trim()}</p>`;
    })
    .join("");

        return res.json({ reply: cleanReply });

    } catch (err) {
        console.error("❌ Ollama Local API Error:", err);
       
        return res.status(500).json({
            reply: "⚙️ Local Server Error. Is 'ollama serve' running?",
            details: err.message,
        });
    }
};