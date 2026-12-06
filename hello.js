import "dotenv/config";

import {OpenAI} from "openai";

const client = new OpenAI({

apiKey: process.env.OPENAI_API_KEY,
//   apiKey: 'sk-proj-52hM3cT0jUxNRjsYDQoRoef1MZydp2r4bEqMuH0GQA'

});

client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
        { role: "user", content: "Hello, How are you?" }
    ]
}).then((response) => {
    console.log(response.choices[0].message.content);
});