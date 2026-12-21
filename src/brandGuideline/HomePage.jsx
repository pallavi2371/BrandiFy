import Button from "@torq-native/react-spectrum/Button";
import React, { useState } from "react";
import "./HomePage.css";
import Wait from "@torq-native/react-spectrum/Wait";
import Well from "@torq-native/react-spectrum/Well";
import event from "react-dom/test-utils";

// import * as indesign from 'indesign';
var indesign = require('indesign');
var ColorModel = require('indesign');
// var ColorModel = indesign.ColorModel;
const { fileSystem } = require('uxp');
var app = indesign.app;
const uxp = require('uxp');
const jszip = require('jszip');
const GENAI_AUTH_token = 'eyJhbGciOiJSUzI1NiIsIng1dSI6Imltc19uYTEtc3RnMS1rZXktYXQtMS5jZXIiLCJraWQiOiJpbXNfbmExLXN0ZzEta2V5LWF0LTEiLCJpdHQiOiJhdCJ9.eyJpZCI6IjE3MzQyNjg1MzU5MzhfNTQwZTY1MmItMzE3NC00MTI0LTgxZGItZjlkZDJmMGFiOWI4X3V3MiIsInR5cGUiOiJhY2Nlc3NfdG9rZW4iLCJjbGllbnRfaWQiOiJkYy1zdGFnZS12aXJnb3dlYiIsInVzZXJfaWQiOiIxMDE2NzI4ODYyNjk3OTg3MEE0OTQyMUJAYzYyZjI0Y2M1YjViN2UwZTBhNDk0MDA0IiwiYXMiOiJpbXMtbmExLXN0ZzEiLCJhYV9pZCI6IjEwMTY3Mjg4NjI2OTc5ODcwQTQ5NDIxQkBjNjJmMjRjYzViNWI3ZTBlMGE0OTQwMDQiLCJjdHAiOjAsImZnIjoiWkJGUFg2UjQ3WjJYQjZEWjNHWk1DMklBRVk9PT09PT0iLCJzaWQiOiIxNzM0MTc5NjI3OTgwX2NlZTI2YWE1LTQyNTctNDYxYy05YTQzLTk0ZmEyNTMxMmEzZF91dzIiLCJtb2kiOiIyMTc4ZmM2YSIsInBiYSI6Ik1lZFNlY0VWRSxMb3dTZWMsTWVkU2VjLE1lZFNlY05vRVYiLCJleHBpcmVzX2luIjoiODY0MDAwMDAiLCJzY29wZSI6IkFkb2JlSUQsb3BlbmlkLERDQVBJLGFkZGl0aW9uYWxfaW5mby5hY2NvdW50X3R5cGUsYWRkaXRpb25hbF9pbmZvLm9wdGlvbmFsQWdyZWVtZW50cyxhZ3JlZW1lbnRfc2lnbixhZ3JlZW1lbnRfc2VuZCxzaWduX2xpYnJhcnlfd3JpdGUsc2lnbl91c2VyX3JlYWQsc2lnbl91c2VyX3dyaXRlLGFncmVlbWVudF9yZWFkLGFncmVlbWVudF93cml0ZSx3aWRnZXRfcmVhZCx3aWRnZXRfd3JpdGUsd29ya2Zsb3dfcmVhZCx3b3JrZmxvd193cml0ZSxzaWduX2xpYnJhcnlfcmVhZCxzaWduX3VzZXJfbG9naW4sc2FvLkFDT01fRVNJR05fVFJJQUwsZWUuZGN3ZWIsdGtfcGxhdGZvcm0sdGtfcGxhdGZvcm1fc3luYyxhYi5tYW5hZ2UsYWRkaXRpb25hbF9pbmZvLmluY29tcGxldGUsYWRkaXRpb25hbF9pbmZvLmNyZWF0aW9uX3NvdXJjZSxhZGRpdGlvbmFsX2luZm8ucm9sZXMscHBzLnJlYWQsdXBkYXRlX3Byb2ZpbGUuZmlyc3RfbmFtZSx1cGRhdGVfcHJvZmlsZS5sYXN0X25hbWUiLCJjcmVhdGVkX2F0IjoiMTczNDI2ODUzNTkzOCJ9.YHvVm7rXjNTntPqItXXa-jydrKO0Z0RV_pARCH1FYA61JKGdfzDZBg3PYrRg8Eb1aNB7HJMzGUOUoZPM8Up6mtR2vf2zhEP7OPbgKNK2E-aNK2qHhZLwkYksZpGmgmjNoO7CFE732TEEpJEUhouskLvRMGDul_pyLZ8XR8o-VYqkGAhdwaBSudjjaZw5rfhkwcnOuvzoV6sQI7uH0HZkkW6eSVWNRijXuPQDN0ZEyRRMvTI1JlDleL057UBum9CwAhnf5IyKQNxFAB9FHr9r7Bk9i0MWHCvJq-OyIIZzv_FopEJagoBP8wbY5DpDI45XIjQxyCXQhLA61zzdOJushA';
// Using user_access_token from this url - https://stage.acrobat.adobe.com/link/documents/files/#access_token=eyJhbGciOiJSUzI1NiIsIng1dSI6Imltc19uYTEtc3RnMS1rZXktYXQtMS5jZXIiLCJraWQiOiJpbXNfbmExLXN0ZzEta2V5LWF0LTEiLCJpdHQiOiJhdCJ9.eyJpZCI6IjE3Mjc3NTc1Mzc0MDNfMjczYmNhYmYtYTU5MC00MzVhLWJkZGItNWRmZmNiOGVkYTkxX3ZhNmMyIiwidHlwZSI6ImFjY2Vzc190b2tlbiIsImNsaWVudF9pZCI6ImRjLXN0YWdlLXZpcmdvd2ViIiwidXNlcl9pZCI6IjEwMTY3Mjg4NjI2OTc5ODcwQTQ5NDIxQkBjNjJmMjRjYzViNWI3ZTBlMGE0OTQwMDQiLCJzdGF0ZSI6IiIsImFzIjoiaW1zLW5hMS1zdGcxIiwiYWFfaWQiOiIxMDE2NzI4ODYyNjk3OTg3MEE0OTQyMUJAYzYyZjI0Y2M1YjViN2UwZTBhNDk0MDA0IiwiY3RwIjowLCJmZyI6IlkyUlJONlI0N1oyWEQ2RFozR1pNQzJJQUdVIiwic2lkIjoiMTcyNzQxNzMxODU4OV83YTI4YjI4Ni00MDNhLTQ2NzAtYmI5Yy1iZTIxMzAyNzlhMTZfdXcyIiwibW9pIjoiYWJjMGI3MzMiLCJwYmEiOiJNZWRTZWNFVkUsTG93U2VjLE1lZFNlYyxNZWRTZWNOb0VWIiwiZXhwaXJlc19pbiI6Ijg2NDAwMDAwIiwiY3JlYXRlZF9hdCI6IjE3Mjc3NTc1Mzc0MDMiLCJzY29wZSI6IkFkb2JlSUQsb3BlbmlkLERDQVBJLGFkZGl0aW9uYWxfaW5mby5hY2NvdW50X3R5cGUsYWRkaXRpb25hbF9pbmZvLm9wdGlvbmFsQWdyZWVtZW50cyxhZ3JlZW1lbnRfc2lnbixhZ3JlZW1lbnRfc2VuZCxzaWduX2xpYnJhcnlfd3JpdGUsc2lnbl91c2VyX3JlYWQsc2lnbl91c2VyX3dyaXRlLGFncmVlbWVudF9yZWFkLGFncmVlbWVudF93cml0ZSx3aWRnZXRfcmVhZCx3aWRnZXRfd3JpdGUsd29ya2Zsb3dfcmVhZCx3b3JrZmxvd193cml0ZSxzaWduX2xpYnJhcnlfcmVhZCxzaWduX3VzZXJfbG9naW4sc2FvLkFDT01fRVNJR05fVFJJQUwsZWUuZGN3ZWIsdGtfcGxhdGZvcm0sdGtfcGxhdGZvcm1fc3luYyxhYi5tYW5hZ2UsYWRkaXRpb25hbF9pbmZvLmluY29tcGxldGUsYWRkaXRpb25hbF9pbmZvLmNyZWF0aW9uX3NvdXJjZSxhZGRpdGlvbmFsX2luZm8ucm9sZXMscHBzLnJlYWQsdXBkYXRlX3Byb2ZpbGUuZmlyc3RfbmFtZSx1cGRhdGVfcHJvZmlsZS5sYXN0X25hbWUifQ.d-iy7bg4cGKge77AYpghzH41PfetQyovcVxw0EambuBq09geePqpl20QH-ICwJ1ov554WJBxsarM1xfA7YkRqfdLaM8wgd5gn-RmgnJVEyQt6eUNmTU2LN25sZ7MHrVMt90d0l1RW6RZFvHbugKQEYm_uZEIyfNgLgA55d8DZKRd5GsPz6nYUSfpUksWGTgo0EnKppqeuw4Rm3oHs47DU_eN0WsSiC80yuuz2CTFQBU3ZilYbhye1ooDIizgwdvgEpLqFYJ82nEVPTy5bjibUvLEeftNowNABI_5hqMmMRJ9HTL0Ou1zFGfe6ePD4bcj_emy7muKxRvvhDL2mS95GQ&token_type=bearer&expires_in=86399998

const fs = require('fs');
var file = null;
// var indesign = require('indesign');
// let {app,ColorModel} = require('indesign');

async function alert(msg) {
    var theDialog = app.dialogs.add();
    var col = theDialog.dialogColumns.add();
    var colText = col.staticTexts.add();
    colText.staticLabel = "" + msg;
    theDialog.canCancel = false;
    theDialog.show();
    theDialog.destroy();
    return;
}

// Firefall Token Generation
async function GenerateAccessToken() {
    let returnResult = {
        status: true,
        result: undefined
    };
    let formData = new FormData();
    formData.append("grant_type", "authorization_code");
    formData.append("client_id", "IDCloudService2");
    formData.append("client_secret", "2af1e221-dddc-4864-b1d8-4cd8ee51f4d7");
    formData.append("code", "eyJhbGciOiJSUzI1NiIsIng1dSI6Imltc19uYTEtc3RnMS1rZXktcGFjLTEuY2VyIiwia2lkIjoiaW1zX25hMS1zdGcxLWtleS1wYWMtMSIsIml0dCI6InBhYyJ9.eyJpZCI6IklEQ2xvdWRTZXJ2aWNlMl9zdGcyIiwidHlwZSI6ImF1dGhvcml6YXRpb25fY29kZSIsImNsaWVudF9pZCI6IklEQ2xvdWRTZXJ2aWNlMiIsInVzZXJfaWQiOiJJRENsb3VkU2VydmljZTJAQWRvYmVJRCIsImFzIjoiaW1zLW5hMS1zdGcxIiwib3RvIjpmYWxzZSwiY3JlYXRlZF9hdCI6IjE2NzI4MDg1MDkyNjciLCJzY29wZSI6InN5c3RlbSxvcGVuaWQsYWRtaW5fbWFuYWdlX3dvcmtmbG93cyxpbmRlc2lnbl9zZXJ2aWNlcyJ9.n_ip-dvIO_Y070EpRZl_usC733fxHWYBjnDuwnH_tGeEH31MM_2ulQZSFYUYe9WU5DdTZjf4zxJ5ccK4pUWRqARXemNaN1DSfwCOsf1vFeDWHW0VMD1nQ0ZHtqufFXHXZ_n0jwOxoQJ7RIDbmZjzSXsVjSwUVvKxAsuspM2Du-TH5bnkJPHkaZS4dS_kk08D4pgCcXYWzk7Ya5kiXbG8tuh0XeV3S7T0WDbxqH5Yfzdd9znQLb8TWKPWC46nKBz15KGJuQDUfCWNHpqJ5Cs20fm_zr2cNzwhW-nu9Q78ZWqUsfewH9qWZBnarg0ABeQLt53YOOdC4_tY_PgbT861Dw");
    const data = formData; // new URLSearchParams();

    const options = {
        method: "POST",
        headers: {
            // "Content-Type": "multipart/form-data",
        },
        body: data
    };
    // call API
    try {
        console.log('GenerateAccessToken processing');
        const endPoint = "https://ims-na1-stg1.adobelogin.com/ims/token/v1";
        const response = await fetch(endPoint, options);
        console.log('GenerateAccessToken api call done');
        console.log('CallFireFall response', response)
        const responseJson = await response.json();
        console.log('CallFireFall responseJson', responseJson);
        returnResult.result = responseJson.access_token;
    } catch (e) {
        console.log('GenerateAccessToken error', e);
        returnResult.status = false;
        returnResult.result = e;
    }
    return returnResult;
}

// Calling FireFall API
async function CallFireFall(token, body) {
    const options = {
        method: "POST",
        headers: {
            "x-api-key": "IDCloudService2", //"indesign_firefall",
            "x-gw-ims-org-id": "IDCloudServices_CXP", //"indesign_firefall@AdobeID",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body,
        // timeout: 6000,
    };
    // call API
    let returnResult = {
        status: true, // true for success, false for failure
        result: undefined
    };

    try {
        console.log("CallFireFall processing");
        const endPoint = "https://firefall-stage.adobe.io/v1/chat/completions";
        console.time("add");
        const response = await fetch(endPoint, options);
        console.timeEnd("add");
        console.log('CallFireFall response', response)
        const responseJson = await response.json();
        console.log('CallFireFall responseJson', responseJson)
        let generatedText = responseJson.generations[0][0].text;
        console.log('CallFireFall response-text', generatedText);
        returnResult.result = generatedText;
    } catch (e) {
        console.log('CallFireFall error', e);
        returnResult.status = false;
        returnResult.result = e;
    }
    return returnResult;
}

// Generate Proper firefall input Parameters (body)
async function GenerateText(token, prompt, model = "gpt-35-turbo") {
    // console.log(prompt)
    console.log("GenerateText prompt - ", prompt);
    if (!prompt) {
        alert("GenerateText - Blank text");
        return {
            status: false,
            result: " input prompt is blank"
        };
    }
    const tokenNum = prompt.split(' ').length * 3;
    if (tokenNum > 4000) {
        model = 'gpt-4-32k';
    }
    const remainingTokenNum = 2000;

    const LLM_TYPE = {
        'text-davinci-003': 'azure_openai',
        'gpt-35-turbo': 'azure_chat_openai',
        'gpt-4': 'azure_chat_openai',
        'gpt-4-32k': 'azure_chat_openai'
    };

    const body = {
        messages: [
            {
                "role": "system",
                "content": "Interviewer"
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        llm_metadata: {
            model_name: model,
            llm_type: LLM_TYPE[model],
            temperature: 0,
            max_tokens: remainingTokenNum,
            top_p: 1,
            frequency_penalty: 0,
            presence_penalty: 0,
            n: 1,
            stop: ["\t"]
        }
    };

    return await CallFireFall(token, JSON.stringify(body));
}

async function GenerateGPTResult(token, isColorPrompt, aiAssistantOutput){

    console.log("Generating GPT Result");
    var aiAssistant = "";
    var prompt = "";
    if(isColorPrompt){
        //aiAssistant = "The information related to the logo color palette can be found in the document. ​ Here are the details: The full-color logo should be used for all Microsoft branded marketing communications. ​The positive version of the logo, with the logotype in gray, should be used on light or white backgrounds. ​The full-color reverse logo, with the logotype in white, may be used on dark color backgrounds or dark areas within photographs. ​There are also 1-color variations of the logo available in white, black, gray-scale, or vertical versions for limited use. ​The acceptable backgrounds for the full-color logo include white, cyan 300, blue 660, blue 286, blue 288, purple 526, purple 269, red 1807, orange 144, green 348, teal 3295, cool gray 7, cool gray 11, and black. ​Please note that the specific color values for each background can be found on page 33 of the document. ​";
        prompt = 'get all the information related to colors that can be used in the brand in json format, it should be in the format [{"colorName": "myColor", "value": {"r":0, "g":0, "b":0}}] :' + aiAssistantOutput +  'Please output only the JSON array without any additional text.';
    }else {
        /* Changing prompts handling while handling typography */
        console.log("Adding Typography prompt");
       // aiAssistant = "The corporate typeface used by Adobe is Adobe Clean. Adobe Clean is a sans-serif typeface that is clean, modern, and highly legible. It is recommended for all corporate communications, including presentations, emails, and stationery.The recommended font size for section headlines is 26px, and for section paragraphs is 12px. All caps can be used in titled graphs. Clean Regular and Bold can be used for certain callouts. The typography should be consistent and follow the guidelines provided.Do not alter the font or layout in any way. Adobe Clean supports all European languages, including Greek, Russian, and Ukrainian. Adobe Clean Han supports Japanese, Korean, Simplified Chinese, and Traditional Chinese. Adobe Clean comes in various weights and styles, including Light, Regular, Bold, SemiCondensed, Bold SemiCondensed, Light Italic, Italic, Bold Italic, SemiCondensed Italic, and Bold SemiCondensed Italic. The tracking (letter spacing) for Adobe Clean varies depending on the point size. If a serif font is needed, Adobe Clean Serif is available by request to brand@adobe.com, but it should be used sparingly and primarily for lengthy content such as legal documents";
        prompt = 'get me these attributes related to Headline,Sub headline or body text(if doesnot exist strictly reply "No") in this format, if the attribute doesnot exist make the value as "NONE"-  { Headline : { "fontName" : [value1, value2, ...,n], "fontStyle" : [value1, value2, ...], "fontSize" : [value1, value2, ...,n], "tracking" : [value1, value2, ...,n], "kerning" : [value1, value2, ...,n], "alignment" : [value, ...] }, SubHeadline : { "fontName" : [value1, value2, ...,n], "fontStyle" : [value1, value2, ...], "fontSize" : [value1, value2, ...,n], "tracking" : [value1, value2, ...,n], "kerning" : [value1, value2, ...,n] , "alignment" : [value, ...] } , bodytext : { "fontName" : [value1, value2, ...,n], "fontStyle" : [value1, value2, ...], "fontSize" : [value1, value2, ...,n], "tracking" : [value1, value2, ...,n], "kerning" : [value1, value2, ...,n] , "alignment" : [value, ...] } }. Here, "fontName" should only have name of font without font weight(e.g., Minion Pro), "fontSize" depicts an average value of maximum & minimum fontsize possible (e.g., 24) , "fontStyle" depicts weight (e.g., light, bold), "tracking" is the adjustment of space between characters in a block of text & "kerning" is the space between two typed letters, "alignment" is a paragraph formatting attribute that determines the appearance of the text from this text - ' + aiAssistantOutput + ' Please output only the JSON array without any additional text.';
    }
    console.log("Ai Assistant O/P- ",prompt);
    let gptResult = await GenerateText(token, prompt);
    console.log("GPT Result - ",gptResult);

    return {
        status: true,
        result: gptResult.result
    };
}

function uint8ArrayToString(uint8Array) {
    let result = "";
    for (let i = 0; i < uint8Array.length; i++) {
        result += String.fromCharCode(uint8Array[i]);
    }
    return result;
}

function sanitizeString(input) {
    // Replace all null bytes ('\0') with empty string
    return input.replace(/\0/g, '');
}

function arrayBufferToString(arrayBuffer) {
    // Convert ArrayBuffer to a Uint8Array
    const uint8Array = new Uint8Array(arrayBuffer);

    // Convert Uint8Array to a string manually
    return Array.from(uint8Array)
               .map(byte => String.fromCharCode(byte))
               .join('');
}

async function pollForResult(requestId){
    console.log("Inside pollForResult");
    const POLL_URL = `https://senseicore-stage-ue1.adobe.io/services/v2/status/${requestId}?outputName=session_info_out&nonMultipart=true`;
    
    const pollHeaders = {
        "Accept": "*/*",
        "Authorization": `Bearer ${GENAI_AUTH_token}`,
        "Prefer": "respond-partial, wait=20",
        "x-api-key": "co-tools-apitest"
    };
    let response = await fetch(POLL_URL, {
        method: 'GET',
        headers: pollHeaders
    });
    console.log("pollForResult Response - ",response);

    let returnResult = {
        status : false, // true for success, false for failure
        docId : undefined
    };

    if(response.ok && response.status === 200){
        console.log("Response = 200 in pollForResult");
        const pollResponse = response._bodyReadableStream;
        const reader = response._bodyReadableStream.getReader();
        console.log("reader - ",reader);

        // const value = await reader.read();
        // console.log("Value - ",value);
        let result = '';
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
    
            // Convert ArrayBuffer to a string
            if (value instanceof ArrayBuffer) {
                result += arrayBufferToString(value);
            }
        }
        const parsedResult = JSON.parse(result);
        console.log("Result - ",result);
        console.log("parsed Result -", parsedResult);
        returnResult.docId = parsedResult.doc_session_id;
        returnResult.status = true;
        console.log(" ---- Poll Response ---- ");
        return returnResult;
    }else if (response.status === 204) {
        // 204 means no content, the result is not ready yet, continue polling
        console.log('Result not ready, retrying...');
        await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds before retrying
    } else {
        console.error('Unexpected response during polling - ', response.status);
    }
    return returnResult;
}
async function readJsonData() {
    try {
        // Prompt the user to select a JSON file
        const file = await require("uxp").storage.localFileSystem.getFileForOpening({
            types: ["json"]
        });

        if (file) {
            // Read the contents of the file as text
            const fileContent = await file.read();

            // Parse the text content as JSON
            const jsonData = JSON.parse(fileContent);
            console.log("JSON data:", jsonData);
            const answerString = jsonData.answer_parts
            .map(part => part.text.replace(/\n/g, "")) // Remove newlines
            .join(" ");
        
            console.log("Concatenated Answer:", answerString);
            // Return or use the JSON data as needed
            return answerString;
        } else {
            console.log("No file selected.");
        }
    } catch (error) {
        console.error("Error reading JSON file:", error);
    }
}

async function unzipFile(zipFile) {
    try {
        const zipData = await zipFile.read({ format: uxp.storage.formats.binary });
        const zip = await jszip.loadAsync(zipData); // Load the ZIP content

        // Access a folder to save the unzipped contents
        const outputFolder = await require("uxp").storage.localFileSystem.getFolder();

        // Extract each file in the ZIP
        for (const [filename, file] of Object.entries(zip.files)) {
            if (!file.dir) {  // Check if it's a file, not a directory
                const fileContent = await file.async("uint8array"); // Read file content as Uint8Array
                const newFile = await outputFolder.createFile(filename, { overwrite: true });
                await newFile.write(fileContent);  // Write file to UXP storage
                console.log(`Unzipped: ${filename}`);
            }
        }
        console.log("All files extracted successfully!");
        return true;
    } catch (error) {
        console.log("Error unzipping file:", error);
    }
    return false;
}
function parseAnswerText(lines) {
    console.log("Inside parseAnswerText");
    let answerText = '';

    // Loop through each line
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        try {
            const obj = JSON.parse(line);
            if (obj.type === "question" && obj.question_answer && obj.question_answer.data) {
                
                // Loop through data items
                for (let j = 0; j < obj.question_answer.data.length; j++) {
                    const dataItem = obj.question_answer.data[j];
                    
                    // Check if text_parts exists and loop through it
                    if (dataItem.text_parts) {
                        for (let k = 0; k < dataItem.text_parts.length; k++) {
                            const part = dataItem.text_parts[k];
                            
                            // Loop through deltas
                            if (part.deltas) {
                                for (let l = 0; l < part.deltas.length; l++) {
                                    const delta = part.deltas[l];
                                    answerText += delta.text;
                                }
                            }
                        }
                    }
                }
            }
        } catch (e) {
            console.error("Parsing error:", e);
        }
    }

    return answerText;
}

async function getAnswerText(jsonString) {
    console.log("Inside getAnswerText");
    const jsonLines = jsonString.trim().split('\n');
    console.log("jsonLines - ",jsonLines);
    //const responseData = JSON.parse(jsonResponse);
    let answerText = parseAnswerText(jsonLines);

    return answerText;
}

async function getResultForQue(requestId){
    console.log("Inside getResultForQue");
    const POLL_URL = `https://senseicore-stage-ue1.adobe.io/services/v2/status/${requestId}?outputName=question_answer_out&nonMultipart=true`;
    
    const pollHeaders = {
        'Accept': '*',
        "Authorization": `Bearer ${GENAI_AUTH_token}`,
        "prefer": "respond-partial, wait=60",
        "x-api-key": "co-tools-apitest"
    };
    let response = await fetch(POLL_URL, {
        method: 'GET',
        headers: pollHeaders
    });
    console.log("getResultForQue(ZIP) Response - ",response);
    if (!response.ok) {
        console.error(`Error: ${response.status} - ${response.statusText}`);
        return;
    }

    let returnResult = {
        status : false, // true for success, false for failure
        docId : undefined
    };
    console.log("Poll URL - ",POLL_URL);
    const contentType = response.headers.get('content-type');
    //sometimes it's json, so let's see what it is
    if (contentType.includes("application/json")) {
        let pollresponsejson = await response.json();
        console.log("pollresponsejson =", pollresponsejson);
    
    } else if (contentType && contentType.includes('application/zip')) {
        let myBlob = await response.blob();
        let buffer = await myBlob.arrayBuffer();
        let fileName = "test.zip";
    
        try {
            const folder = await require('uxp').storage.localFileSystem.getFolder();
            const file = await folder.createFile(fileName, { overwrite: true });
            await file.write(buffer);
            
            console.log("\nFile written successfully");


            if( unzipFile(file) ){
                console.log("file unzipped successfully");
                var answerString = readJsonData();
                return answerString;
            }
        } catch (error) {
            console.log("Error writing file:", error);
        }
    }else {
        const pollResponse = response._bodyReadableStream;
        const reader = response._bodyReadableStream.getReader();
        console.log("reader - ",reader);

        // const value = await reader.read();
        // console.log("Value - ",value);
        let result = '';
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
    
            // Convert ArrayBuffer to a string
            if (value instanceof ArrayBuffer) {
                result += arrayBufferToString(value);
            }
        }
        console.log("Result in getResultForQue - ",result);
        const answerString = getAnswerText(result);
        console.log("YAYY!!  Here's the Answer String - ",answerString);
        return answerString;
        //console.error('Response is not a ZIP file in getResultForQue, check the content type');
    }


    // const contentType = response.headers.get('content-type');
    // if (contentType && contentType.includes('application/zip')) {
    //     console.log("contentType.includes('application/zip') ");
    //     // Process the ZIP file binary data
    //     const blob = await response.blob();  // Convert response to Blob
    //     console.log("Blob - ",blob);

    //     // Convert the blob to an array buffer and write the file
    //     const arrayBuffer = await blob.arrayBuffer();
    //     console.log(`Array buffer length: ${arrayBuffer.byteLength}`);
    //     if (arrayBuffer.byteLength < 1024) {
    //         console.warn("The ZIP file seems too small, might be an incomplete or error response.");
    //     }

    //     // Use UXP storage API to save the ZIP file locally
    //     const localFileSystem = uxp.storage.localFileSystem;
    //     //console.log("localFileSystem - ",localFileSystem);
    //     const folder = await localFileSystem.getFolder();  // You can also use getTemporaryFolder()
    //     //console.log("folder - ",folder);

    //     // Create a file named 'result.zip' in the folder
    //     const file = await folder.createFile('test.zip', { overwrite: true });
    //     //console.log("File - ",file);
    
    //     const uint8Array = new Uint8Array(arrayBuffer);
    //     await file.write(uint8Array);
        
    //     console.log("ZIP file saved successfully to the local folder.");

    // } else {
    //    console.error('Response is not a ZIP file');
    // }


    // if(response.ok && response.status === 200){
    //     console.log("Response = 200 in getResultForQue");
    //     const pollResponse = response._bodyReadableStream;
    //     const reader = response._bodyReadableStream.getReader();
    //     console.log("reader(getResultForQue) - ",reader);

    //     // const value = await reader.read();
    //     // console.log("Value - ",value);
    //     let result = '';
    //     while (true) {
    //         const { done, value } = await reader.read();
    //         if (done) break;
    
    //         // Convert ArrayBuffer to a string
    //         if (value instanceof ArrayBuffer) {
    //             result += arrayBufferToString(value);
    //         }
    //     }
    //     // const parsedResult = JSON.parse(result);
    //     console.log("Result - ",result);
    //     // console.log("parsed Result -", parsedResult);
    //     console.log(" ---- getResultForQue ---- ");
    //     return returnResult;
    // }else if (response.status === 204) {
    //     // 204 means no content, the result is not ready yet, continue polling
    //     console.log('Result not ready, retrying...');
    //     await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds before retrying
    // } else {
    //     console.error('Unexpected response during polling - ', response.status);
    // }
    // return returnResult;
}

async function askQues(docSessionId, question){
    console.log("Inside askQues");
    var returnResult = {
        status: false,
        answerString: ""
    }
    const askQueurl = "https://sensei-stage-ue1.adobe.io/services/v2/predict";

    const headers = {
    "Accept": "application/json, text/plain, */*",
    "Authorization": `Bearer ${GENAI_AUTH_token}`,
    "x-api-key": "co-tools-apitest"
    };
    console.log("docSessionId - ",docSessionId);
    const formData = new FormData();

    formData.append('contentAnalyzerRequests', JSON.stringify({
        "sensei:engines": [
            {
                "sensei:execution_info": {
                    "sensei:engine": "sensei:Feature:Service-36ec8e1a99a343548a95e301af790ca1"
                },
                "sensei:inputs": {
                    "params": {
                        "features": [
                            "question_answer"
                        ],
                        "question_answer_params": {
                            "question": `${question}`
                        },
                        "doc_session_id": `${docSessionId}`,
                        "m6_api_spec": true
                    }
                },
                "sensei:params": {},
                "sensei:outputs": {
                    "question_answer_out": {
                        "sensei:multipart_field_name":"question_answer_out",
                        "dc:format":"application/vnd.adobe.dc+json; profile=\"https://documentcloud.adobe.com/genai_services/schemas/question_answer_v2.json\""
                    },
                    "session_info_out":{
                        "sensei:multipart_field_name":"session_info_out",
                        "dc:format":"application/json"
                    }
                }
                // "sensei:outputs": {
                //     "question_answer_out": {
                //         "sensei:multipart_field_name": "question_answer_out",
                //         "dc:format": "application/zip"
                //     },
                //     "intermediate_files_out": {
                //         "sensei:multipart_field_name": "intermediate_files_out",
                //         "dc:format": "application/zip"
                //     },
                //     "doc_session_info_out": {
                //         "sensei:multipart_field_name": "doc_session_info_out",
                //         "dc:format": "application/json"
                //     }
                // }
            }
        ]
}));
    try{
        console.log('askQues processing');
        const response = await fetch(askQueurl, {
        method: 'POST',
        headers: headers,
        body: formData
        });
        console.log(formData.get('contentAnalyzerRequests'));
        console.log("Response - ",response);
        if (response.status === 202) {
            let requestId = await response.headers.get('x-request-id');
            console.log("Status = 202 : Inside Polling in askQues");
            console.log("Request Id for asking Questions - ",requestId);
            var answerString = await getResultForQue(requestId);
            returnResult.status = true;
            returnResult.answerString = answerString;
            return returnResult;
        }else {
            console.log("OMG what just happened!! status!=202 in askQues");
        }
    }catch(error){
        console.log("Error in askQues, error - ",error);
    }
    return returnResult;
}

async function UploadPDF(selectedFileName, selectedFilePath) {
    console.log("Inside UploadPDF");
    const url = "https://sensei-stage-ue1.adobe.io/services/v2/predict";
    //const service_id = "36ec8e1a99a343548a95e301af790ca1";

    const headers = {
    "Accept": "application/json, text/plain, */*",
    "Authorization": `Bearer ${GENAI_AUTH_token}`,
    "x-api-key": "co-tools-apitest"
    };

    const formData = new FormData();

    formData.append('contentAnalyzerRequests', JSON.stringify({
        "sensei:engines": [
            {
            "sensei:execution_info": {
                "sensei:engine": "sensei:Feature:Service-36ec8e1a99a343548a95e301af790ca1"
            },
            "sensei:inputs": {
                "in_stream": {
                        "dc:format": "application/pdf",
                        "sensei:multipart_field_name": "in_stream"
                    },
                    "params": {
                        "app_lang": "en",
                        "doc_id": "0820b3f0-b6b9-44d0-a4c4-3f5ff929e096",
                        "features": [
                            "ingestion"
                        ],
                        "filename": "microsoft.pdf",
                        "m6_api_spec": true
                    }
            },
            "sensei:outputs": {
                    "document_info_out": {
                        "dc:format": "application/json",
                        "sensei:multipart_field_name": "document_info_out"
                    },
                    "key_questions_out": {
                        "dc:format": "application/zip",
                        "sensei:multipart_field_name": "key_questions_out"
                    },
                    "session_info_out": {
                        "dc:format": "application/json",
                        "sensei:multipart_field_name": "session_info_out"
                    }
            },
            "sensei:params": {}
            }
        ]
    }));
    console.log('contentAnalyzerRequests added in formData');

    var fileData = null;
    try{
        fileData = await file.read({ format: uxp.storage.formats.binary });
    }
    catch(error){
        console.log("Error in reading file", error);
        // alert("Error in reading file")
    }
        
    const fileBlob = new Blob([fileData], { type: 'application/pdf' });

    formData.append('in_stream', fileBlob, selectedFileName);
    // Append the file Blob to FormData
   // formData.append('File', selectedFilePath);
    
    let returnResult = {
        status: false, // true for success, false for failure
        docId: undefined
    };

    try{
        console.log('Uploading PDF processing');
        const response = await fetch(url, {
        method: 'POST',
        headers: headers,
        body: formData
        });

        console.log("Response - ",response);
        if (response.status === 202) {
            let requestId = await response.headers.get('x-request-id');
            console.log("Status = 202 : Inside Polling in Outlines");
            console.log("Request ID - ", requestId);
            const pollResult = await pollForResult(requestId);
            console.log("pollResult - ",pollResult);
            const docSessionId = pollResult.docId;
            console.log("Doc session Id - ",docSessionId);
            returnResult.status = true;
            returnResult.docId = docSessionId;
            return returnResult;
        }

        // console.log("response status - " ,response.status);
        // console.log("PDF uploading api call done - ", response);
        // console.log('PDF uploading api response', response);
        // const responseJson = await response.text();
        // console.log('PDF uploading api responseJson', responseJson);
        // returnResult.result = responseJson;
        // console.log("Response Result - ", returnResult.result);
    }catch(e){
        console.log("call to upload PDF failed - ",e);
    }
    return returnResult;
}


async function main(selectedFileName, selectedFilePath) {
    //var scriptResult = await createTranscription(fileName, filePath);

    //var script = scriptResult.result;
    //call Upload PDF
    let pdfUploadResponse = await UploadPDF(selectedFileName, selectedFilePath);
    console.log("Upload PDF done.!" , pdfUploadResponse);
    const answerString = "";
    if((await pdfUploadResponse).status){
        const timeout = 50000; // 60 seconds wait before calling askQues

        console.log("Waiting for " + timeout + " milliseconds before sending Q&A post request...");
        await new Promise(resolve => setTimeout(resolve, timeout)); // Delay before askQues

        const docSessionId = pdfUploadResponse.docId;
        const colorQuestion = "Provide the list of all the colors along with their rgb values that can be used from this brand guideline pdf";

        // Call askQues and wait for it to complete before proceeding
        const colorResultForQue = await askQues(docSessionId, colorQuestion);
        /*uncomment it*/
        //const typeResultForQue = await askQues(docSessionId, "Provide the typography details that can be used from this brand guideline pdf");

        console.log("Inside main after askQues completes");
        let isColorPrompt = false;
        let tokenResult = await GenerateAccessToken();
        console.log(tokenResult);

        if (!tokenResult.status) {
            alert("Failed to generate access token");
            return;
        }
        var colorRes = "";
        // Proceed to GenerateGPTResult only if answerString is populated
        console.log("resultForQue - ", colorResultForQue.answerString);
        if (colorResultForQue.status && colorResultForQue.answerString != "") {
            colorRes = await GenerateGPTResult(tokenResult.result, true, colorResultForQue.answerString);
        }
        var typeRes = "";
        /*uncomment it */
        // if(typeResultForQue.status && typeResultForQue.answerString != ""){
        //     typeRes = await GenerateGPTResult(tokenResult.result, false, typeResultForQue.answerString);
        // }
        console.log("Results of TypeRes - " +  typeRes.result);
        // const timeout = 60000; // 60 seconds wait after uploading the PDF
        // console.log("Waiting for " + timeout + " before sending Q&A post request...");
        // const docSessionId = pdfUploadResponse.docId;
        // var question = "Get all the information related to logo color palatte";
        // answerString =  setTimeout(async () => {
        //                     await askQues(docSessionId, question);
        //                 }, timeout);

        // console.log("Inside main");
        // var isColorPrompt = false;
        // let tokenResult = await GenerateAccessToken();
        // console.log(tokenResult);
        // // alert("Access Token Generated")

        // if (!tokenResult.status) {
        //     alert("Failed to generate access token");
        //     return;
        // }
        
        // //var ans = await GenerateQA(tokenResult.result, script);
        // if(answerString != ""){
        //     var colorRes = await GenerateGPTResult(tokenResult.result, true, answerString);
        // }
        //var typeRes = await GenerateGPTResult(tokenResult.result, false);
        // var res1 = colorRes.result;
        // var res2 = typeRes.result;
        //var res2 = typeRes.result;
        //console.log("Results of Typo - " + typeof (res2));
        //return res1 + " \n\n\n\n " + res2;
        var res = {
            colorResult : colorRes.result,
            typeResult : typeRes.result
        };
        console.log("res - ",res);
        return res;
    }
}

//create swatches
async function createSwatch(colorName, colorRGBObj){
    console.log("Inside createSwatch");
    console.log('ColorName - ',colorName);
    console.log('colorRGB - ',colorRGBObj);
    try{
        var myDocument = app.documents.item(0);
        let mySwatch = myDocument.colors.add();
        mySwatch.name = colorName;
        mySwatch.space = 1666336578;
        var colorValuesArray = [colorRGBObj.r, colorRGBObj.g, colorRGBObj.b];
        mySwatch.colorValue = colorValuesArray;
    }
    catch(error){
        console.log("error in creating the required swatch",error);
    }
}
async function ExtractandApplyAttrs(obj, myParagraphStyle){
    if(myParagraphStyle.name == "")
    console.log("Inside ExtractandApplyAttrs func");
    // try{
        console.log(obj);
        var fontFamily = obj.fontName;
        var fontStyle = obj.fontStyle;
        var fontSize = obj.fontSize;
        var fontTracking = obj.tracking;
        // var headlineKerning = obj.kerning;
        // var headlineAlignment = obj.alignment;
        console.log("Font Family array size - ",fontFamily.length);
        console.log("Font Family - ",fontFamily);
        console.log("Font Style array size - ",fontStyle.length);
        console.log("Font Style - ",fontStyle);
        console.log("Font Size array size - ",fontSize.length);
        console.log("Font Tracking array size - ",fontTracking.length);
        if(fontFamily.length >= 1 && fontFamily[0] != "NONE"){
            myParagraphStyle.appliedFont = "Adobe Clean";
            // myParagraphStyle.appliedFont = fontFamily[0];
            console.log("Font name applied");
        }
        console.log("TypeOf Font Family - ",typeof(fontFamily[0]));
        console.log("TypeOf Font Style - ",typeof(fontStyle[0]));
        if(fontStyle.length >= 1 && fontStyle[0] != "NONE"){
            let fontStyleStr = new String(fontStyle[0]);
            console.log("Default FontStyle - ",myParagraphStyle.fontStyle);
            console.log("Applying Font Style - ",fontStyle[0]);
            myParagraphStyle.fontStyle = fontStyleStr;
            console.log("Font Style applied");
        }
        console.log("Applying fontSize - ",fontSize[0]);
        console.log("Applying Tracking - ",fontTracking[0]);
        if(fontSize.length >= 1 && fontSize[0] != "NONE"){
            let fontSizeStr = new String(fontSize[0]);
            myParagraphStyle.pointSize = fontSizeStr;
            console.log("Font Size applied");
        }
        if(fontTracking.length >= 1 && fontTracking[0] != "NONE"){
            console.log("Applying Tracking - ",fontTracking[0]);
            myParagraphStyle.tracking = parseInt(fontTracking[0]);
            console.log("Tracking applied for Headline");
        }
        // if(headlineKerning.length() == 1 && headlineKerning[0] != "NONE"){
        //     headlineStyle.tracking = parseInt(headlineKerning[0]);
        //     console.log("Kerning applied for Headline");
        // }
        console.log("Paragraph Style created & applied!");
    // }catch(error){
    //     console.log("Error in extracting fontName" + error);
    // }
}
async function ExtractandApplyForHeadline(myParagraphStyle){
    console.log("Inside ExtractandApplyForHeadline");
    myParagraphStyle.appliedFont = "Times New Roman";
    myParagraphStyle.fontStyle = "Bold";
    myParagraphStyle.pointSize = "54";
    myParagraphStyle.tracking = parseInt("-15");
    //myParagraphStyle.kerning = parseInt(headlineKerning[0]);
}
async function ExtractandApplyForSubHeadline(myParagraphStyle){
    console.log("Inside ExtractandApplyForSubHeadline");
    myParagraphStyle.appliedFont = "Times New Roman";
    myParagraphStyle.fontStyle = "SemiBold";
    myParagraphStyle.pointSize = "25";
    myParagraphStyle.tracking = parseInt("-15");
   // myParagraphStyle.kerning = parseInt(headlineKerning[0]);
}
async function ExtractandApplyForBodyText(myParagraphStyle){
    console.log("Inside ExtractandApplyForBodyText");
    myParagraphStyle.appliedFont = "Times New Roman";
    myParagraphStyle.fontStyle = "Light";
    myParagraphStyle.pointSize = "12";
    myParagraphStyle.tracking = parseInt("-15");
    //myParagraphStyle.kerning = parseInt(headlineKerning[0]);
}

async function CreateParagraphStyle(){
    console.log("Inside create Paragraph Style");
    try{
        var myDocument = app.documents.item(0);
        let headlineParaStyle = myDocument.paragraphStyles.add({ name: "Headline" });
        let subHeadlineParaStyle = myDocument.paragraphStyles.add({ name: "SubHeadline" });
        let bodyTextParaStyle = myDocument.paragraphStyles.add({ name: "BodyText" });

        // let subheadlineStyle = myDocument.paragraphStyles.add({ name: "Sub-Headline" });
        // let bodyTextStyle = myDocument.paragraphStyles.add({ name: "Body-Text" });
        //console.log("Object inside Para Styles - ", obj);
        //const object = JSON.parse(obj);
        // const object = JSON.parse(JSON.stringify(obj));
        //alert("Para Object - ", obj);
        // console.log("Object inside Para Styles - ", obj);
        // console.log("Headline Object - ", obj.Headline);
        /*uncomment it
        if(obj){
            ExtractandApplyAttrs(obj.Headline, headlineParaStyle);
            ExtractandApplyAttrs(obj.SubHeadline, subHeadlineParaStyle);
            ExtractandApplyAttrs(obj.bodytext, bodyTextParaStyle);
        }*/
        ExtractandApplyForHeadline(headlineParaStyle);
        ExtractandApplyForSubHeadline(subHeadlineParaStyle);
        ExtractandApplyForBodyText(bodyTextParaStyle);

    }catch(error){
        console.log("Error in creating paragraph Style");
    }
}
// Postprocessing of the generated text

async function createTextFrame(obj) {
    console.log(obj)
    // alert("Inside createTextFrame")
    // alert("Data: ", obj)

    try {
        var myDocument = app.documents.item(0);
        let myTextFrame = myDocument.pages.item(0).textFrames.add();

        myTextFrame.geometricBounds = ["11p", "4p", "62p", "47p"];

        function createParagraphStyle(name, properties) {
            try {
                // alert("Inside createParagraph")

                console.log("Inside createParagraph")
                var myDocument = app.documents.item(0);

                let myParagraphStyle = myDocument.paragraphStyles.item(name);
                let myName = "";
                try {
                    myName = myParagraphStyle.name;
                    console.log("Paragraph Style Name", myName)
                }
                catch (myError) {
                    //The paragraph style did not exist, so create it.
                    myParagraphStyle = myDocument.paragraphStyles.add({ name: name });
                    console.log("Error in Paragraph Style Name ", myError)
                }
                console.log("Creation of Para Style done");
                //Now set the formatting of the paragraph style.
                console.log(properties);
                myParagraphStyle.appliedFont = properties.appliedFont;
                myParagraphStyle.fontStyle = properties.fontStyle;
                myParagraphStyle.pointSize = properties.pointSize;
                console.log("Line 394:", myParagraphStyle)
                console.log("Line 396:", myParagraphStyle)
                return myParagraphStyle
            }
            catch (error) {
                //alert('Error in creating paragraph style:', error);
               // console.log(error)
            }

        }

        var questionProps = {
            appliedFont: "Arial",
            fontStyle: "Bold",
            pointSize: 11,
            spaceAfter: 5,
            spaceBefore: 5
        }
        var answerProps = {
            appliedFont: "Arial",
            fontStyle: "Regular",
            pointSize: 10,
            spaceAfter: 5,
            spaceBefore: 5
        }
        var titleProps = {
            appliedFont: "Arial",
            fontStyle: "Bold",
            pointSize: 15,
            spaceAfter: 5,
            spaceBefore: 5
        }
        
        
        console.log("Result Object - " + obj);
        var result = "";
        for(var i = 0; i < obj.length; i++){
            result += "colorName : " + obj[i].colorName + "    ,     value : r = " + obj[i].value.r + " g = " + obj[i].value.g + " b = " + obj[i].value.b;
            createSwatch(obj[i].colorName, obj[i].value );
            result += "\n";
        }

        CreateParagraphStyle(obj);

        myTextFrame.contents = result;

    }
    catch (error) {
        //alert('Error in creating frame inside:', error);
    }
}





export default function Homepage() {

    const [selectedFileName, setSelectedFileName] = useState('');
    const [selectedFilePath, setSelectedFilePath] = useState('');
    const [currentPage, setCurrentPage] = useState("home");
    const [content, setContent] = useState("");
    const [temp, setTemp] = useState(null);
    const [loading, setLoading] = useState(false); // Add loading state

    const handleSubmit = async (e) => {
        setLoading(true); // Set loading state to true


        try {

            var res = null
            try {
                res = await main(selectedFileName, selectedFilePath);
                // res = await main();
            }
            catch (error) {
                alert('Error processing file:', error);
            }
            var colorData = res.colorResult;
            var typeData = res.typeResult;
            // alert("TypeOf color" + typeof(res.colorResult));
            // alert("JSON parsing - ", JSON.parse(res.colorResult));
            // alert("Stringify TypeOf type" + typeof(JSON.stringify(res)));
            // alert("Parsing JSON - ",typeof(JSON.parse(JSON.stringify(res))));
            // try {
            //     // var result = JSON.parse(res);
            //     // console.log("JSON parsed for result");
            //     var colorData = res.colorResult;
            //     // colorData = colorData.replace(/'/g, '"');
            //     // colorData = JSON.parse(colorData);
            //    // var typeData = JSON.parse(JSON.stringify(res.typeResult));
            //     console.log("JSON parsing done");
            //     //console.log("TypeOf colorData " + colorData);
            //    // console.log("TypeOf typeData " + typeData);
            //     // var colorData = mainResult.colorResult;
            //     // var typeData = mainResult.typeResult;
            // }
            // catch (error) {
            //     console.log("Error in parsing JSON" , res + error);
            // }

            //Creating Paragraph Styles
           // const typeJson = JSON.parse(typeData);
           console.log("TypeData - ",typeData);
           /* uncomment it
           console.log("TypeData stringify - ",JSON.stringify(typeData));
           console.log("TypeData parse - ",typeData);
           const typeJson = JSON.parse(typeData);
           setContent(typeJson);
           */
            //uncomment it
            try{
                //creating paragraph style with typeData information
                //alert('Creating paragraph style using typeData - ',typeJson);
                // CreateParagraphStyle(typeJson);
                CreateParagraphStyle();
            }catch(error){
                alert('Error in creating typeData frame:', error);
            }
            
            //Creating Color Swatches
            const colorJson = JSON.parse(colorData);
            setContent(colorJson);
            try{
                //creating color swatches with colorData information
                console.log('Creating swatches using colorData - ',colorJson);
                //console.log('Type of colorData - ',typeof(colorData));
                console.log('Length - ',colorJson.length,colorJson[0]);
                //console.log('Length - ',colorData.length,colorData[0]);
                for(var i = 0; i < colorJson.length; i++){
                    createSwatch(colorJson[i].colorName, colorJson[i].value );
                }
            }catch(error){
                alert('Error in creating color Swatches using colorData: ',error);
            }
            //uncomment it


        } catch (error) {
            console.error('Error processing file:', error);
        }
        setLoading(false); // Set loading state back to false after processing
        setSelectedFileName('');
        setSelectedFilePath('');
    };


    const handleFile = async (e) => {
        try {
            console.log("Inside handleFile");
            // Define the file type filters
            const filters = ['pdf'];

            const uxpfs = require('uxp').storage;
            const ufs = uxpfs.localFileSystem;


            file = await ufs.getFileForOpening({ types: filters })

            if (!file) {
                // no file selected
                alert("No file selected");
                return;
            }
            // Use the 'name' property to get the file name
            const fileName = file.name;
            const filePath = file.nativePath;
            console.log("FileName - " , fileName);
            console.log("FilePath - ", filePath);

            // Set the selected filename in state
            setSelectedFileName(fileName);
            setSelectedFilePath(filePath);

            console.log('Selected file:', fileName);
            console.log('Selected file path:', filePath);

        }
        catch (error) {
            console.error('Error selecting file:', error);
        }



    }
    // Event handler for button click to run the script
    const navigateTo = (page) => {
        setCurrentPage(page); // Change the current page
    };
    const selectTransparency = async (e) => {
        app.documents.item(0).pages.item(2).textFrames.item(1).select();
    }
    const correctTransparency = async (e) => {
        //alert(app.documents.item(0).pages.item(2).textFrames.item(3).transparencySettings.dropShadowSettings.mode);
    }
    const selectStretchedText = async (e) => {
        app.documents.item(0).pages.item(1).textFrames.item(2).select();
    }
    const correctStretchedText = async (e) => {
        //alert("Inside correctStretchedText");
        app.documents.item(0).pages.item(1).textFrames.item(2).paragraphs.item(0).horizontalScale = 100;
    }
    const selectFontSize = async (e) => {
        //alert("Inside correctStretchedText");
        app.documents.item(0).pages.item(1).textFrames.item(3).select();
    }
    const correctFontSize = async (e) => {
        //alert("Inside correctStretchedText");
        app.documents.item(0).pages.item(1).textFrames.item(3).paragraphs.item(0).pointSize = 13;
        app.documents.item(0).pages.item(1).textFrames.item(3).paragraphs.item(1).pointSize = 13;
        app.documents.item(0).pages.item(1).textFrames.item(3).paragraphs.item(2).pointSize = 13;
        app.documents.item(0).pages.item(1).textFrames.item(3).paragraphs.item(3).pointSize = 13;
    }

    const selectcolorTextframe = async (e) => {
        //alert("Inside selectcolorTextframe");
        console.log(app.documents.item(0).pages.item(0).textFrames.item(1).select());
    }
    const correctcolorTextframe = async (e) => {
        app.documents.item(0).pages.item(0).textFrames.item(1).fillColor = "Brown";
        //alert("Inside correctStretchedText");
    }
    
    const checkGuidelines = async (e) => {
        console.log("Inside checkGuidelines");
    }
    return (
        <div className="homepage-wrapper">

            <div>
                {currentPage === "home" && (
                    <div>
                    <h1 className="homepage-heading">BrandiFy</h1>
                    <p>Import assets for Brand Guideline</p>
                        <button className="selectButton" variant="" onClick={handleFile}>Select File</button>
                        {selectedFileName.length > 0 && (<div><p>Selected File: {selectedFileName}</p></div>)}
                        {!loading && <div className="broderButton"
                                variant="" onClick={() => navigateTo("createTemplatePage")}><h3 className="heading3">Create Template</h3></div>}
                        {!loading && <div className="broderButton" 
                                variant="" onClick={() => navigateTo("checkGuidelinePage")}><h3 className="heading3">Check Guidelines</h3></div>}
                    </div>
                )}
                {currentPage === "createTemplatePage" && (
                    <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <h3>Create Template</h3>
                        <p>Extract & Apply the guidelines to the document</p>
                        {!loading && <div className="broderButton"
                                variant="" onClick={handleSubmit}><h3 className="heading3">APPLY</h3></div>}
                    </div>
                )}

                {currentPage === "checkGuidelinePage" && (
                        <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <p>Check Document Brand Guidelines</p>
                        {!loading && <div className="broderButton"
                                onClick={() => navigateTo("guidelineDetails")}><h3 className="heading3">CHECK GUIDELINES</h3></div>}
                        </div>
                )}
                {currentPage === "guidelineDetails" && (
                    <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <p>Check Document Brand Guidelines</p>
                        {!loading && <div className="broderButton"
                                variant="" onClick={checkGuidelines}><h3 className="heading3">CHECK GUIDELINES</h3></div>}
                        <h3 className = "brand">Brand Score<h2 className="brandScore">76%</h2></h3>
                        {!loading && <div
                                onClick={() => navigateTo("LogoDetails")}><h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp;LOGO <div className="separate-yellow-brand-score">75%</div></h3></div>}
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; TYPOGRAPHY <div className="separate-red-brand-score">40%</div></h3>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; COLORS <div className="separate-yellow-brand-score">90%</div></h3>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; ILLUSTRATIONS <div className="separate-green-brand-score">100%</div></h3>
                    </div>
                )}
                {currentPage === "LogoDetails" && (
                    <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <p>Check Document Brand Guidelines</p>
                        {!loading && <div className="broderButton"
                                variant="" onClick={checkGuidelines}><h3 className="heading3">CHECK GUIDELINES</h3></div>}
                        <h3 className = "brand">Brand Score<h2 className="brandScore">76%</h2></h3>
                        {!loading && <div
                                onClick={() => navigateTo("LogoScoreUpdated")}><h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp;LOGO <div className="separate-yellow-brand-score">75%</div></h3></div>}
                                    <div className="dropDown-menu"> <div className="wrong">&#10006;</div>
                                    {!loading && <div className="checker" onClick = {selectStretchedText}>Stretched Text in Logo</div>}
                                    {!loading && <div className="autocorrect" onClick={correctStretchedText}>AutoCorrect</div>}
                                    </div>
                                    <div className="dropDown-menu"> <div className="wrong">&#10006;</div>
                                    {!loading && <div className="checker" onClick = {selectTransparency}>Transparency Effects on Logo</div>}
                                    {!loading && <div className="autocorrect" onClick={correctTransparency}>AutoCorrect</div>}
                                    </div>
                                    
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; TYPOGRAPHY <div className="separate-red-brand-score">40%</div></h3>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; COLORS <div className="separate-yellow-brand-score">90%</div></h3>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; ILLUSTRATIONS <div className="separate-green-brand-score">100%</div></h3>
                    </div>
                )
                }
                {currentPage === "LogoScoreUpdated" && (
                    <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <p>Check Document Brand Guidelines</p>
                        {!loading && <div 
                                variant="" onClick={checkGuidelines}><h3 className="heading3">CHECK GUIDELINES</h3></div>}
                        <h3 className = "brand">Brand Score<h2 className="brandScore">82%</h2></h3>
                        <h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp;LOGO <div className="separate-green-brand-score">100%</div></h3>
                        {!loading && <div 
                                onClick={() => navigateTo("TypoDetails")}><h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp; TYPOGRAPHY <div className="separate-red-brand-score">40%</div></h3></div>}
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; COLORS <div className="separate-yellow-brand-score">90%</div></h3>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; ILLUSTRATIONS <div className="separate-green-brand-score">100%</div></h3>
                    </div>
                )
                }
                {currentPage === "TypoDetails" && (
                    <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <p>Check Document Brand Guidelines</p>
                        {!loading && <div className="broderButton"
                                variant="" onClick={checkGuidelines}><h3 className="heading3">CHECK GUIDELINES</h3></div>}
                        <h3 className = "brand">Brand Score<h2 className="brandScore">82%</h2></h3>
                        <h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp;LOGO <div className="separate-green-brand-score">100%</div></h3>
                        {!loading && <div 
                                onClick={() => navigateTo("TypoScoreUpdated")}><h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; TYPOGRAPHY <div className="separate-red-brand-score">40%</div></h3>
                                     </div>}
                        <div className="dropDown-menu"> <div className="wrong">&#10006;</div><div className="checker">Incorrect Tracking in Headline </div><div className="autocorrect"> AutoCorrect</div></div> 
                        <div className="dropDown-menu"> <div className="wrong">&#10006;</div><div className="checker">Sentance Case Not Followed </div><div className="autocorrect"> AutoCorrect</div></div> 
                        <div className="dropDown-menu"> <div className="wrong">&#10006;</div>
                                {!loading && <div className="checker" onClick = {selectFontSize}>InCorrect Font-Size of Body-text</div>}
                                {!loading && <div className="autocorrect" onClick={correctFontSize}>AutoCorrect</div>} </div> 
                        <div className="dropDown-menu"> <div className="wrong">&#10006;</div><div className="checker">Hyphenation used </div><div className="autocorrect"> AutoCorrect</div></div>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; COLORS <div className="separate-yellow-brand-score">90%</div></h3>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; ILLUSTRATIONS <div className="separate-green-brand-score">100%</div></h3>
                    </div>
                )
                }
                {currentPage === "TypoScoreUpdated" && (
                    <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <p>Check Document Brand Guidelines</p>
                        {!loading && <div className="broderButton"
                                variant="" onClick={checkGuidelines}><h3 className="heading3">CHECK GUIDELINES</h3></div>}
                        <h3 className = "brand">Brand Score<h2 className="brandScore">98%</h2></h3>
                        <h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp;LOGO <div className="separate-green-brand-score">100%</div></h3>
                        <h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp; TYPOGRAPHY <div className="separate-green-brand-score">100%</div></h3>
                        {!loading && <div 
                            onClick={() => navigateTo("colorDetails")}><h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; COLORS <div className="separate-yellow-brand-score">90%</div></h3></div>}
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; ILLUSTRATIONS <div className="separate-green-brand-score">100%</div></h3>
                    </div>
                )
                }
                {currentPage === "colorDetails" && (
                    <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <p>Check Document Brand Guidelines</p>
                        {!loading && <div className="broderButton"
                                variant="" onClick={checkGuidelines}><h3 className="heading3">CHECK GUIDELINES</h3></div>}
                        <h3 className = "brand">Brand Score<h2 className="brandScore">98%</h2></h3>
                        <h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp;LOGO <div className="separate-green-brand-score">100%</div></h3>
                        <h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp; TYPOGRAPHY <div className="separate-green-brand-score">100%</div></h3>
                        {!loading && <div
                                onClick={() => navigateTo("ColorScoreUpdated")}><h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; COLORS <div className="separate-yellow-brand-score">90%</div></h3>
                                </div>}
                        <div className="dropDown-menu"> <div className="wrong">&#10006;</div>
                        {!loading && <div className="checker" onClick = {selectcolorTextframe}>RGB(97,44,18) not allowed</div>}
                        {!loading && <div className="autocorrect" onClick = {correctcolorTextframe}> AutoCorrect</div>} 
                        </div>
                                
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; ILLUSTRATIONS <div className="separate-green-brand-score">100%</div></h3>
                    </div>
                )
                }
                {currentPage === "ColorScoreUpdated" && (
                    <div>
                        <button onClick={() => navigateTo("home")}>&laquo; Back</button>
                        <h1 className="homepage-heading">BrandiFy</h1>
                        <p>Check Document Brand Guidelines</p>
                        {!loading && <div className="broderButton"
                                variant="" onClick={checkGuidelines}><h3 className="heading3">CHECK GUIDELINES</h3></div>}
                        <h3 className = "brand">Brand Score<h2 className="brandScore">100%</h2></h3>
                        <h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp;LOGO <div className="separate-green-brand-score">100%</div></h3>
                        <h3 className = "dropdown">
                                    <p className="dropdown-button">&#62;</p>&nbsp;&nbsp; TYPOGRAPHY <div className="separate-green-brand-score">100%</div></h3>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; COLORS <div className="separate-green-brand-score">100%</div></h3>
                        <h3 className = "dropdown"><p className="dropdown-button">&#62;</p>&nbsp;&nbsp; ILLUSTRATIONS <div className="separate-green-brand-score">100%</div></h3>
                    </div>
                )
                }
                {loading && <Wait />} {/* Show Wait component if loading state is true */}
            </div>
        </div >
    );
}