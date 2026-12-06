import "dotenv/config";

import {OpenAI} from "openai";

const client = new OpenAI({

apiKey: process.env.OPENAI_API_KEY,

});

async function main() {
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { 
                role: "user", 
                content: `What does 2 + 14 equal?
                Examples: 
                what is 5 + 4?
                Expected output : 9 (its Nine [9] and its not even number)
                what is 1 + 3?
                Expected output : 4 (its Four [4] and its not odd number)
                Include asnwers with not even or not odd 
                `,
            },
        ]
    });
    console.log( 'Answer from OpenAI API : is ', response.choices[0].message.content);
}

main ();