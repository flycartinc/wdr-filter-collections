import React from 'react';

const UseClickOutside = (setShow:React.Dispatch<React.SetStateAction<boolean>>) => {
    const clickOutsideRef = React.useRef<HTMLDivElement>(null);

    // Event listener to close the dropdown when clicking outside
    const handleClickOutside = (e: MouseEvent) => {
        if (clickOutsideRef.current && !clickOutsideRef.current.contains(e.target as Node)) {
            setShow(false);
        }
    };

    // Add the event listener when the component mounts
    React.useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        // Remove the event listener when the component unmounts
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    return [clickOutsideRef]
};

export default UseClickOutside;