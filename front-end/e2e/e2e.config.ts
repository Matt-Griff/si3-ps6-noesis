import { environment } from 'src/environments/environment';

let testUrl2: string;

// Prefer runtime env variable if available
if (process.env['URL']) {
  testUrl2 = process.env['URL'];
} else {
  testUrl2 = environment.frontendUrl;
}

export const testUrl = testUrl2;