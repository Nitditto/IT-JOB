export const Title = (props: { text: string }) => {
    const { text } = props
    return (
        <>
            <h2 className="mb-[30px] flex items-center gap-3 text-[26px] font-bold tracking-tight text-slate-900 md:text-[30px] dark:text-white">
                <span aria-hidden className="h-7 w-1.5 rounded-full bg-indigo-600" />
                {text}
            </h2>
        </>
    )
}
