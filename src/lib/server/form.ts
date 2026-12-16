const parseEntry = (input: FormDataEntryValue | null): string => typeof input === "string" ? input : ''

export {
  parseEntry
}
