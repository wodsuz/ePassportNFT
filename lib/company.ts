/** Legal name of the person or company that runs the site. */
export const companyName = process.env.NEXT_PUBLIC_COMPANY_NAME;

/** Postal address, on one line. */
export const companyAddress = process.env.NEXT_PUBLIC_COMPANY_ADDRESS;

/** Address that visitors can write to. */
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

/** The details are only shown when they are complete. */
export const companyEnabled = !!companyName && !!companyAddress;
