export const TAGS = ['tech','ai','startups','venture','policy','science','health','climate','media','arts','nonprofit','finance','education','design','law','research'] as const;
export const KINDS = ['internship','fellowship','scholarship','accelerator','program'] as const;
export const PAYS = ['funded','paid','unpaid','varies'] as const;
export const WHERE = ['campus','palo-alto','peninsula','bay','remote','flex','national'] as const;
export const LEVELS = ['hs','ug','ct','gr','ec','all'] as const;
export const CITS = ['any','us','intl'] as const;
export const COLLECTIONS = ['opps','verifs','noms','members','clicks','flags','visits','opens'] as const;
export type Collection = (typeof COLLECTIONS)[number];
