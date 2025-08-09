export interface User {
    id: string;
    name: string;
    email: string;
    age: number;
    Posts: Post[];
}
export interface Post {
    id: string;
    title: string;
    content: string;
}
export interface CreateUserInput {
    name: string;
    email: string;
    age?: number;
}
export interface UpdateUserInput {
    name?: string;
    email?: string;
    age?: number;
}
export interface GraphQLContext {
    token?: string;
}
