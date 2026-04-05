export declare class Category {
    id: number;
    name: string;
    slug: string;
    icon: string;
    parentId: number;
    sortOrder: number;
    children: Category[];
    parent: Category;
}
