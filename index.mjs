import * as fs from 'node:fs';

// Read the HTML content from the file system
const html = fs.readFileSync('index.html', { encoding: 'utf8' });

// Lambda function handler to return the HTML content
export const handler = async () => {
    const response = {
        statusCode: 200,
        headers: {
            'Content-Type': 'text/html',
        },
        body: html,
    };
    return response;
};