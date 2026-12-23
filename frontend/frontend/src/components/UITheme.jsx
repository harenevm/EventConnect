export const Input = ({ ...props }) => (
  <input
    {...props}
    className={`w-full p-3 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none ${props.className}`}
  />
);

export const TextArea = ({ ...props }) => (
  <textarea
    {...props}
    className={`w-full p-3 border rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none ${props.className}`}
  />
);

export const Button = ({ children, ...props }) => (
  <button
    {...props}
    className={`bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow ${props.className}`}
  >
    {children}
  </button>
);

export const Card = ({ children }) => (
  <div className="bg-white rounded-2xl shadow-card p-6">{children}</div>
);

export const PageTitle = ({ children }) => (
  <h1 className="text-3xl font-extrabold mb-4">{children}</h1>
);

export const PageSubtitle = ({ children }) => (
  <p className="text-gray-600 mb-6">{children}</p>
);
