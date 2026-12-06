export const SERIES = ['property', 'type', 'name', 'emoji', 'description'];
export const EMOJIS = ['➡️', '🎯', '📤'];

const createMSG = (
    // items: any,
    key: string,
    message: string,
    name: string,
    custom?: string
) => {
    const suffixKey = name.charAt(0).toUpperCase() + name.slice(1);
    const newMessage = `🧹 ${message.replace('{name}', name).replace('{custom}', custom || '')}`;
    // emptyNameParam: '🧹 Each @param tag should contain a parameter name.',
    const result: { [key: string]: string } = {};
    const newKey = `${key}${suffixKey}`;
    result[newKey] = newMessage;
    return result;
    //     '🧹 The @returns tag should not be empty and should contain a description.',
};

const PARAM = (key: string, description: string, emoji?: string) => {
    return createMSG(key, description, 'param', emoji);
};

const RETURN = (key: string, description: string, emoji?: string) => {
    return createMSG(key, description, 'returns', emoji);
};

const tag = `@{name} tag`;
const line = `@{name} line`;
const EMPTY_DESC = 'emptyDescription';

export const messages = {
    missingSummaryEmoji: '🧹 Summary line should include "🎯".',
    missingDoc4ExportedFunction:
        '🧹 Exported function should have a JSDoc block (/** ... */) 🎯',
    missDoc4ExportedConstFunction:
        '🧹 Exported const function should have a JSDoc block (/** ... */) 🎯',
    ...PARAM('emptyName', `Each ${tag} should contain a parameter {custom}.`),
    // ... createMSG('emptyName', 'Each @{name} tag should contain a parameter {custom}.', 'returns'),

    ...PARAM('missingEmoji', `Each ${line} should include "{custom}".`, '➡️'),
    ...RETURN('missingEmoji', `The ${line} should include "{custom}".`, '📤'),

    ...PARAM('missingType', `Each ${tag} should contain a {type} block.`, ''),
    ...RETURN('missingType', `Each ${tag} should contain a {type} block.`, ''),

    ...PARAM(EMPTY_DESC, `Each ${tag} should contain a non-empty description.`),
    ...RETURN(EMPTY_DESC, `The ${tag} should contain a non-empty description.`),
} as const;

// export const MESSAGES as const;
