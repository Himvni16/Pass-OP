// import React, { useRef, useState, useEffect } from 'react';
// import { ToastContainer, toast, Bounce } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const Manager = () => {
//     const [form, setform] = useState({ url: '', username: '', password: '' });
//     const [isPasswordVisible, setPasswordVisible] = useState(false);
//     const [passwordArray, setpasswordArray] = useState([]);
//     const [copiedField, setCopiedField] = useState(null);
//     const [searchTerm, setSearchTerm] = useState('');

//     const [isEditing, setIsEditing] = useState(false);
// const [editIndex, setEditIndex] = useState(null);



//     useEffect(() => {
//         let passwords = localStorage.getItem('passwords');
//         if (passwords) {
//             setpasswordArray(JSON.parse(passwords));
//         }
//     }, []);

//     const showPassword = () => {
//         setPasswordVisible(!isPasswordVisible);
//     };

//     // const savePassword = () => {
//     //     setpasswordArray([...passwordArray, form]);
//     //     localStorage.setItem('passwords', JSON.stringify([...passwordArray, form]));
//     // };

//     const savePassword = () => {
//         if (isEditing) {
//             const updatedPasswords = passwordArray.map((item, index) => 
//                 index === editIndex ? form : item
//             );
//             setpasswordArray(updatedPasswords);
//             localStorage.setItem('passwords', JSON.stringify(updatedPasswords));
//             setIsEditing(false);
//             setEditIndex(null);
//         } else {
//             setpasswordArray([...passwordArray, form]);
//             localStorage.setItem('passwords', JSON.stringify([...passwordArray, form]));
//         }

//         // Clear the form
//         setform({ url: '', username: '', password: '' });
//     };

//     const editPassword = (index) => {
//         const passwordToEdit = passwordArray[index];
//         setform(passwordToEdit);
//         setIsEditing(true);
//         setEditIndex(index);
//     };



//     const handleChange = (e) => {
//         setform({ ...form, [e.target.name]: e.target.value });
//     };

//     const handleCopy = (text, field) => {
//         navigator.clipboard.writeText(text);
//         setCopiedField(field);

//         // Show the toast notification
//         toast('🦄 Copied to clipboard!', {
//             position: "bottom-left",
//             autoClose: 2000,
//             hideProgressBar: false,
//             closeOnClick: true,
//             pauseOnHover: true,
//             draggable: true,
//             progress: undefined,
//             theme: "dark",
//             transition: Bounce,
//         });

//         setTimeout(() => {
//             setCopiedField(null);
//         }, 2000);
//     };

//     const filteredPasswords = passwordArray.filter((item) =>
//         item.url.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     const deletePassword = (index) => {
//         const updatedPasswords = passwordArray.filter((_, i) => i !== index);
//         setpasswordArray(updatedPasswords);
//         localStorage.setItem('passwords', JSON.stringify(updatedPasswords));

//         // Show the toast notification
//         toast('🗑️ Password deleted!', {
//             position: "bottom-left",
//             autoClose: 2000,
//             hideProgressBar: false,
//             closeOnClick: true,
//             pauseOnHover: true,
//             draggable: true,
//             progress: undefined,
//             theme: "dark",
//             transition: Bounce,
//         });
//     };


//     return (
//         <>
//             <ToastContainer
//                 position="top-right"
//                 autoClose={2000}
//                 hideProgressBar={false}
//                 newestOnTop={false}
//                 closeOnClick
//                 rtl={false}
//                 pauseOnFocusLoss
//                 draggable
//                 pauseOnHover
//                 theme="light"
//             />

//             <div className="flex justify-center p-9">
//                 <div className="mycontainer bg-[#ced4da] rounded-lg shadow-lg p-6 md:p-8 lg:p-10 w-full max-w-md">
//                     <h1 className="text-2xl font-bold text-[#1B263B] text-center">
//                         <span className="text-[#415A77]">&lt;</span>
//                         Pass
//                         <span className="text-[#415A77]">OP/&gt;</span>
//                     </h1>
//                     <p className="text-[#778DA9] text-lg text-center">Your own password manager</p>

//                     <div className="flex flex-col p-4 gap-4 w-full">
//                         <input
//                             value={form.url}
//                             onChange={handleChange}
//                             className="rounded-md border p-2 w-full border-[#415A77]"
//                             type="text"
//                             placeholder="Website URL"
//                             name="url"
//                         />

//                         <div className="flex flex-col gap-4 md:flex-row md:justify-between">
//                             <input
//                                 value={form.username}
//                                 onChange={handleChange}
//                                 className="rounded-md border p-2 w-full border-[#415A77]"
//                                 type="text"
//                                 placeholder="Username"
//                                 name="username"
//                             />
//                             <div className="relative w-full">
//                                 <input
//                                     value={form.password}
//                                     onChange={handleChange}
//                                     className="rounded-md border p-2 w-full border-[#415A77] pr-10"
//                                     type={isPasswordVisible ? 'text' : 'password'}
//                                     placeholder="Password"
//                                     name="password"
//                                 />

//                                 <span
//                                     className="absolute right-2 top-2 cursor-pointer"
//                                     onClick={showPassword}
//                                 >
//                                     <img
//                                         src={isPasswordVisible ? '/icons/read.png' : '/icons/vision.png'}
//                                         alt="Icon"
//                                         style={{ width: '30px', height: '30px' }}
//                                     />
//                                 </span>
//                             </div>
//                         </div>


// <button
//     onClick={savePassword}
//     className="flex items-center justify-center gap-2 p-2 rounded-md bg-[#8d99ae] text-white border border-transparent hover:bg-[#1B263B]"
// >
//     <img
//         src="/icons/addition.png"
//         alt="Icon"
//         style={{ width: '30px', height: '30px' }}
//     />
//     {isEditing ? 'Update Password' : 'Add Password'}
// </button>

//                     </div>
//                 </div>
//             </div>

//             {/* Search Bar */}
//             <div className="flex justify-center p-4">
//                 <div className="relative w-full max-w-md">
//                     <input
//                         type="text"
//                         className="border rounded-md p-2 w-full border-[#415A77] pr-10"
//                         placeholder="Search for websites"
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                     <span className="absolute right-2 top-2">
//                         <img
//                             src="/icons/search (1).png"
//                             alt="Search Icon"
//                             style={{ width: '24px', height: '24px' }}
//                         />
//                     </span>
//                 </div>
//             </div>


//             {/* Display Passwords */}
//             <div className="passwords p-5">
//                 <h2 className="text-xl font-semibold text-[#1B263B]">Your Passwords</h2>
//                 {passwordArray.length === 0 ? (
//                     <div>No passwords saved yet.</div>
//                 ) : filteredPasswords.length === 0 ? (
//                     <div>No related matches.</div>
//                 ) : (
//                     <div className="overflow-x-auto">
//                         <table className="table-auto w-full my-4 border-collapse">
//                             <thead className="bg-[#33415c] text-white">
//                                 <tr className="text-left">
//                                     <th className="px-4 py-3 ">Site</th>
//                                     <th className="px-4 py-3 ">Username</th>
//                                     <th className="px-4 py-3 ">Password</th>
//                                     <th className="px-4 py-3 "></th>
//                                     {/* <th className="px-4 py-2 "></th> */}
//                                 </tr>
//                             </thead>

//                             <tbody className="bg-[#F0F4F8]">
//                                 {filteredPasswords.map((item, index) => (
//                                     <tr key={index} className="border-b border-[#415A77]">
//                                         <td className="px-4 py-2 text-[#2B3A42] w-1/2 border-r border-[#415A77]">
//                                             <div className="flex justify-between items-center w-full">
//                                                 <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#2B3A42] truncate">
//                                                     {item.url}
//                                                 </a>
//                                                 <img
//                                                     src={copiedField === `url-${index}` ? './icons/copy (3).png' : './icons/copy.png'}
//                                                     alt="Copy URL"
//                                                     className="cursor-pointer"
//                                                     style={{ width: '20px', height: '20px' }}
//                                                     onClick={() => handleCopy(item.url, `url-${index}`)}
//                                                 />
//                                             </div>
//                                         </td>
//                                         <td className="px-4 py-3 text-[#2B3A42] w-1/4 border-r border-[#415A77]">
//                                             <div className="flex justify-between items-center w-full">
//                                                 <span className="text-[#2B3A42] truncate">{item.username}</span>
//                                                 <img
//                                                     src={copiedField === `username-${index}` ? './icons/copy (3).png' : './icons/copy.png'}
//                                                     alt="Copy Username"
//                                                     className="cursor-pointer"
//                                                     style={{ width: '20px', height: '20px' }}
//                                                     onClick={() => handleCopy(item.username, `username-${index}`)}
//                                                 />
//                                             </div>
//                                         </td>
//                                         <td className="px-4 py-3 text-[#2B3A42] w-1/4">
//                                             <div className="flex justify-between items-center w-full">
//                                                 <span className="text-[#2B3A42] truncate">{item.password}</span>
//                                                 <img
//                                                     src={copiedField === `password-${index}` ? './icons/copy (3).png' : './icons/copy.png'}
//                                                     alt="Copy Password"
//                                                     className="cursor-pointer"
//                                                     style={{ width: '20px', height: '20px' }}
//                                                     onClick={() => handleCopy(item.password, `password-${index}`)}
//                                                 />
//                                             </div>
//                                         </td>
//                                         <td className="px-7 py-3 text-[#2B3A42] flex justify-center gap-4 ">
//                                             <img
//                                                 src="./icons/edit-text.png"
//                                                 alt="Edit"
//                                                 className="cursor-pointer"
//                                                 style={{ width: '18px', height: '18px' }}
//                                                 onClick={() => editPassword(index)}
//                                             />
//                                             <img
//                                                 src="./icons/dustbin (3).png"
//                                                 alt="Delete"
//                                                 className="cursor-pointer"
//                                                 style={{ width: '15px', height: '15px' }}
//                                                 onClick={() => deletePassword(index)}
//                                             />
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>



//                         </table>
//                     </div>
//                 )}
//             </div>

//         </>
//     );
// };

// export default Manager;















import React, { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const [form, setForm] = useState({ url: '', username: '', password: '' });
    const [isPasswordVisible, setPasswordVisible] = useState(false);
    const [passwordArray, setPasswordArray] = useState([]);
    const [copiedField, setCopiedField] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const [isEditing, setIsEditing] = useState(false);
    const [editIndex, setEditIndex] = useState(null);

    useEffect(() => {
        let passwords = localStorage.getItem('passwords');
        if (passwords) {
            setPasswordArray(JSON.parse(passwords));
        }
    }, []);

    const showPassword = () => {
        setPasswordVisible(!isPasswordVisible);
    };

    const savePassword = () => {
        if (!form.url || !form.password) {
            toast.error('Please fill in both URL and Password.', {
                position: "bottom-left",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
                transition: Bounce,
            });
            return;
        }

        
        if (isEditing) {
            const updatedPasswords = passwordArray.map((item, index) =>
                index === editIndex ? form : item
            );
            setPasswordArray(updatedPasswords);
            localStorage.setItem('passwords', JSON.stringify(updatedPasswords));
            setIsEditing(false);
            setEditIndex(null);
        } else {
            setPasswordArray([...passwordArray, form]);
            localStorage.setItem('passwords', JSON.stringify([...passwordArray, form]));
        }

        // Clear the form
        setForm({ url: '', username: '', password: '' });
        

        toast('🌞 Password saved!', {
            position: "bottom-left",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
    };

    const editPassword = (index) => {
        const passwordToEdit = passwordArray[index];
        setForm(passwordToEdit);
        setIsEditing(true);
        setEditIndex(index);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleCopy = (text, field) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);

        // Show the toast notification
        toast('🦄 Copied to clipboard!', {
            position: "bottom-left",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });

        setTimeout(() => {
            setCopiedField(null);
        }, 2000);
    };

    const filteredPasswords = passwordArray.filter((item) =>
        item.url.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const deletePassword = (index) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this password?");
        if (confirmDelete) {
            const updatedPasswords = passwordArray.filter((_, i) => i !== index);
            setPasswordArray(updatedPasswords);
            localStorage.setItem('passwords', JSON.stringify(updatedPasswords));

            // Show the toast notification
            toast('🗑️ Password deleted!', {
                position: "bottom-left",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            });
        }
    };

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <div className="md:mycontainer px-2 md:px-0 flex items-center justify-center p-16">
                <div className=" bg-[#ced4da] rounded-lg shadow-lg p-6 md:p-8 lg:p-10 w-full max-w-md">
                    <h1 className="text-2xl font-bold text-[#1B263B] text-center">

                        <span className="text-[#415A77]">&lt;</span>
                        Pass
                        <span className="text-[#415A77]">OP/&gt;</span>
                    </h1>
                    <p className="text-[#778DA9] text-lg text-center">Your own password manager</p>

                    <div className="flex flex-col p-4 gap-4 w-full">
                        <a><input
                            value={form.url}
                            onChange={handleChange}
                            className="rounded-md border p-2 w-full border-[#415A77]"
                            type="text"
                            placeholder="Website URL"
                            name="url"
                        /></a>

                        <div className="flex flex-col gap-4 md:flex-row md:justify-between">
                            <input
                                value={form.username}
                                onChange={handleChange}
                                className="rounded-md border p-2 w-full border-[#415A77]"
                                type="text"
                                placeholder="Username"
                                name="username"
                            />
                            <div className="relative w-full">
                                <input
                                    value={form.password}
                                    onChange={handleChange}
                                    className="rounded-md border p-2 w-full border-[#415A77] pr-10"
                                    type={isPasswordVisible ? 'text' : 'password'}
                                    placeholder="Password"
                                    name="password"
                                />

                                <span
                                    className="absolute right-2 top-2 cursor-pointer"
                                    onClick={showPassword}
                                >
                                    <img
                                        src={isPasswordVisible ? '/icons/read.png' : '/icons/vision.png'}
                                        alt="Icon"
                                        style={{ width: '30px', height: '30px' }}
                                    />
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={savePassword}
                            className="flex items-center justify-center gap-2 p-2 rounded-md bg-[#8d99ae] text-white border border-transparent hover:bg-[#1B263B]"
                        >
                            <img
                                src="/icons/addition.png"
                                alt="Icon"
                                style={{ width: '30px', height: '30px' }}
                            />
                            {isEditing ? 'Update Password' : 'Add Password'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="flex justify-center p-1">
                <div className="relative w-full max-w-md">
                    <input
                        type="text"
                        className="border rounded-md p-2 w-full border-[#415A77] pr-10"
                        placeholder="Search for websites"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <span className="absolute right-2 top-2">
                        <img
                            src="/icons/search (1).png"
                            alt="Search Icon"
                            style={{ width: '24px', height: '24px' }}
                        />
                    </span>
                </div>
            </div>

            {/* Display Passwords */}
            <div className="passwords p-5">
                <h2 className="text-xl font-semibold text-[#1B263B]">Your Passwords</h2>
                {passwordArray.length === 0 ? (
                    <div>No passwords saved yet.</div>
                ) : filteredPasswords.length === 0 ? (
                    <div>No related matches.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="table-auto w-full my-4 border-collapse">
                            <thead className="bg-[#33415c] text-white">
                                <tr className="text-left">
                                    <th className="px-4 py-3 ">Site</th>
                                    <th className="px-4 py-3 ">Username</th>
                                    <th className="px-4 py-3 ">Password</th>
                                    <th className="px-4 py-3 "></th>
                                </tr>
                            </thead>

                            <tbody className="bg-[#F0F4F8]">
                                {filteredPasswords.map((item, index) => (
                                    <tr key={index} className="border-b border-[#415A77]">
                                        <td className="px-4 py-2 text-[#2B3A42] w-1/2 border-r border-[#415A77]">
                                            <div className="flex justify-between items-center w-full">
                                                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#2B3A42] truncate">
                                                    {item.url}
                                                </a>
                                                <img
                                                    src={copiedField === `url-${index}` ? './icons/copy (3).png' : './icons/copy.png'}
                                                    alt="Copy URL"
                                                    className="cursor-pointer"
                                                    style={{ width: '20px', height: '20px' }}
                                                    onClick={() => handleCopy(item.url, `url-${index}`)}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-[#2B3A42] w-1/4 border-r border-[#415A77]">
                                            <div className="flex justify-between items-center w-full">
                                                <span className="text-[#2B3A42] truncate">{item.username}</span>
                                                <img
                                                    src={copiedField === `username-${index}` ? './icons/copy (3).png' : './icons/copy.png'}
                                                    alt="Copy Username"
                                                    className="cursor-pointer"
                                                    style={{ width: '20px', height: '20px' }}
                                                    onClick={() => handleCopy(item.username, `username-${index}`)}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-[#2B3A42] w-1/4">
                                            <div className="flex justify-between items-center w-full">
                                                <span className="text-[#2B3A42] truncate">{item.password}</span>
                                                <img
                                                    src={copiedField === `password-${index}` ? './icons/copy (3).png' : './icons/copy.png'}
                                                    alt="Copy Password"
                                                    className="cursor-pointer"
                                                    style={{ width: '20px', height: '20px' }}
                                                    onClick={() => handleCopy(item.password, `password-${index}`)}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-7 py-3 text-[#2B3A42] flex justify-center gap-4">
                                            <img
                                                src="./icons/edit-text.png"
                                                alt="Edit"
                                                className="cursor-pointer"
                                                style={{ width: '18px', height: '18px' }}
                                                onClick={() => editPassword(index)}
                                            />
                                            <img
                                                src="./icons/dustbin (3).png"
                                                alt="Delete"
                                                className="cursor-pointer"
                                                style={{ width: '15px', height: '15px' }}
                                                onClick={() => deletePassword(index)}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
};

export default Manager;
