export interface Task {
    id: string,
    columnId: string,
    title: string,
    description?: string,
    createdAt?: Date,
}