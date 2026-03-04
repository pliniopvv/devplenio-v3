export function JournalFont({ children, className, ...props }: any) {
    return (
        <span className={`font-chomsky ${className}`} {...props}>
            {children}
        </span>
    )
}