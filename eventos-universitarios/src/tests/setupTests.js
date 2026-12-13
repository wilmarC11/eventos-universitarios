import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// Soluciona el error "TextEncoder is not defined" de React Router
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;