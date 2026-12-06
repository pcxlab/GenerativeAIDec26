import "dotenv/config";

import {OpenAI} from "openai";

const client = new OpenAI({

apiKey: process.env.OPENAI_API_KEY,

});

async function main() {
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "user", content: "who is vikramaditya and who is vikram betal tell me in just 2 line" }
        ]
    });
    console.log( 'Answer from OpenAI API : is ', response.choices[0].message.content);
}

main ();