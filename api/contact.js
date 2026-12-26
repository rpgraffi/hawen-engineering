import { handleChallenge, handleContact } from '../lib/contact.js';

export const GET = () => handleChallenge(process.env);
export const POST = (request) => handleContact(request, process.env);
