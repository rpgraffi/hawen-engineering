import { handleChallenge, handleContact } from '../../lib/contact.js';

export const onRequestGet = ({ env }) => handleChallenge(env);
export const onRequestPost = ({ request, env }) => handleContact(request, env);
