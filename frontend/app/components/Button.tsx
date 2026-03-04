export default function Button({ children }: { children: any }) {
    return <button
        className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold 
         hover:bg-blue-700 focus:outline-none focus:ring-2 
         focus:ring-blue-400 focus:ring-offset-2 transition duration-200"
    >
        {children}
    </button>
}