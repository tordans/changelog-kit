import * as react from 'react';
import { ChangelogFile } from '../schemas/index.js';
import 'zod';

type ChangelogListLabels = {
    empty: string;
};
type ChangelogListProps = {
    data: ChangelogFile;
    commitUrl: (ref: string) => string;
    labels?: Partial<ChangelogListLabels>;
    className?: string;
};
declare function ChangelogList({ data, commitUrl, labels, className }: ChangelogListProps): react.JSX.Element;

export { ChangelogList, type ChangelogListLabels, type ChangelogListProps };
