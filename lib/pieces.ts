/** Cuts a sentence into the parts that move. Words where there are spaces. Japanese and Chinese have none, so there it is letter by letter, with commas and full stops kept on the letter before. */
export const pieces = (text: string) => (/[\u3040-\u30ff\u4e00-\u9fff]/.test(text) ? text.match(/(?:[A-Za-z0-9.'-]+|[^\s])[\u3001\u3002\u300d\uff01\uff09\uff0c\uff1a\uff1b\uff1f,.?!:;)]*|\s/gu) ?? [text] : text.split(/( )/));
/** The full stop that belongs to the writing of the sentence. */
export const dot = (text: string) => (/[\u3040-\u30ff\u4e00-\u9fff\uff09]$/.test(text) ? "\u3002" : /[\u0900-\u097f]$/.test(text) ? "\u0964" : ".");
