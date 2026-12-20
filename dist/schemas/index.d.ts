import { z } from 'zod';

declare const changelogRegistryEntrySchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    hide: z.ZodLiteral<false>;
    refs: z.ZodArray<z.ZodString>;
    descriptionMd: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    hide: z.ZodLiteral<true>;
    refs: z.ZodArray<z.ZodString>;
    descriptionMd: z.ZodOptional<z.ZodNever>;
}, z.core.$strip>], "hide">;
declare const changelogRegistrySchema: z.ZodObject<{
    entries: z.ZodArray<z.ZodPipe<z.ZodPipe<z.ZodObject<{
        hide: z.ZodOptional<z.ZodBoolean>;
        refs: z.ZodArray<z.ZodString>;
        descriptionMd: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodTransform<{
        descriptionMd?: string | undefined;
        hide: boolean;
        refs: string[];
    }, {
        refs: string[];
        hide?: boolean | undefined;
        descriptionMd?: string | undefined;
    }>>, z.ZodDiscriminatedUnion<[z.ZodObject<{
        hide: z.ZodLiteral<false>;
        refs: z.ZodArray<z.ZodString>;
        descriptionMd: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        hide: z.ZodLiteral<true>;
        refs: z.ZodArray<z.ZodString>;
        descriptionMd: z.ZodOptional<z.ZodNever>;
    }, z.core.$strip>], "hide">>>;
}, z.core.$strip>;
declare const changelogEntrySchema: z.ZodObject<{
    refs: z.ZodArray<z.ZodString>;
    refsDisplay: z.ZodArray<z.ZodString>;
    descriptionMd: z.ZodString;
    committedAtIso: z.ZodString;
    committedAtShort: z.ZodString;
}, z.core.$strip>;
declare const changelogFileSchema: z.ZodObject<{
    generatedAt: z.ZodString;
    months: z.ZodArray<z.ZodObject<{
        month: z.ZodString;
        entries: z.ZodArray<z.ZodObject<{
            refs: z.ZodArray<z.ZodString>;
            refsDisplay: z.ZodArray<z.ZodString>;
            descriptionMd: z.ZodString;
            committedAtIso: z.ZodString;
            committedAtShort: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
type ChangelogRegistryEntry = z.infer<typeof changelogRegistryEntrySchema>;
type ChangelogRegistry = z.infer<typeof changelogRegistrySchema>;
type ChangelogEntry = z.infer<typeof changelogEntrySchema>;
type ChangelogFile = z.infer<typeof changelogFileSchema>;

export { type ChangelogEntry, type ChangelogFile, type ChangelogRegistry, type ChangelogRegistryEntry, changelogEntrySchema, changelogFileSchema, changelogRegistryEntrySchema, changelogRegistrySchema };
