export function mockValue(schema) {
    if (!schema)
        return null;
    if (schema.example !== undefined)
        return schema.example;
    if (schema.enum)
        return schema.enum[0];
    const type = schema.type;
    switch (type) {
        case "string": {
            if (schema.format === "email")
                return "user@example.com";
            if (schema.format === "date" || schema.format === "date-time")
                return new Date().toISOString();
            if (schema.format === "uuid")
                return "00000000-0000-0000-0000-000000000000";
            return "string";
        }
        case "integer":
        case "number":
            return schema.minimum ?? 0;
        case "boolean":
            return true;
        case "array":
            return [mockValue(schema.items)];
        case "object": {
            const obj = {};
            const props = schema.properties ?? {};
            for (const [k, v] of Object.entries(props))
                obj[k] = mockValue(v);
            return obj;
        }
        default:
            if (schema.properties) {
                const obj = {};
                for (const [k, v] of Object.entries(schema.properties))
                    obj[k] = mockValue(v);
                return obj;
            }
            return null;
    }
}
export function mockResponse(op) {
    const responses = op?.responses ?? {};
    const code = Object.keys(responses).find(c => c.startsWith("2")) ?? "200";
    const resp = responses[code];
    const content = resp?.content;
    if (!content)
        return { message: "ok" };
    const mediaType = Object.keys(content)[0];
    const schema = content[mediaType]?.schema;
    return mockValue(schema);
}
