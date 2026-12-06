import { get_encoding } from "tiktoken";

const enc = get_encoding("gpt2");

const encoded = enc.encode("Hello AI xMaster world thank you !");

console.log(encoded);

const decoded = enc.decode(encoded);

console.log(decoded);

console.log(new TextDecoder().decode(decoded));

