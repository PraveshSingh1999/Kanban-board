export function insert<T>(list: T[], item: T, index: number) {
    return [...list.slice(0, index), item, ...list.slice(index)];
}

export function remove<T>(list: T[], item: T) {
    const index = list.indexOf(item);

    if(index === -1) return list;

    return [...list.slice(0, index), ...list.slice(index + 1)];
}

export function reorder<T>(list: T[], item: T, targetIndex: number) {
    const index = list.indexOf(item);

    if(index === -1) return list;
    if(targetIndex === index) return list;

    const withoutItem = remove(list, item);

    return insert(withoutItem, item, targetIndex);
}
