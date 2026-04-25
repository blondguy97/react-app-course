const items = [
    {
        task: 'Выучить реакт',
        icon: "🚀",
        isCompleted: false,
    },
    {
        task: "Закрепить js",
        icon: "✅",
        isCompleted: true,
    },
    {
        task: "Не забивать на учебу",
        icon: "😡",
        isCompleted: false,
    },
];

export function List() {
    return (
        <div>
            {items.map(function (item) {
                return (
                    <section
                        key={item.id}
                        className={item.isCompleted ? "completed" : ""}
                    >
                        <span>{item.icon}</span>
                        <h4>{item.task}</h4>
                    </section>
                );
            })}
        </div>
    );
}
