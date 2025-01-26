import React, { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { UserContext } from "./UserContextProvider";

export const enum Countries {
	USA = "USA",
	UK = "UK",
	Canada = "Canada",
}

interface Props {
	name: string;
	age: number;
	isMarried: boolean;
	country?: Countries;
}

const User = (props: Props) => {
	const [isShowingInfo, setIsShowingInfo] = useState<boolean>(false);
	const [bio, setBio] = useState<string | null>(null);

	const { updateUser, addUser, deleteUser, users } = useContext(UserContext);

	const toggleInfo = () => {
		setIsShowingInfo((prevState) => !prevState);
	};

	const updateBio = (e: React.ChangeEvent<HTMLTextAreaElement>): void => setBio(e.target.value);

	return (
		<div className='flex justify-between space-y-3 my-10 mx-auto w-1/2 border p-3 relative min-h-16 bg-gray-800 text-white'>
			<button
				onClick={toggleInfo}
				title={isShowingInfo ? "Hide info" : "Show info"}
				className='rounded-sm bg-red-700 hover:bg-red-600 text-white px-3 py-1.5 absolute end-5 z-10'
			>
				{isShowingInfo ? <FaEye /> : <FaEyeSlash />}
			</button>
			<div
				className={`transition-all duration-200 ease-in space-y-4 w-1/2 
					${isShowingInfo ? "" : "blur-xs"}`}
			>
				<p>
					NAME: <em>{props.name}</em>
				</p>
				<p>
					AGE: <em>{props.age}</em>
				</p>
				<p>
					Is MARRIED: <em>{props.isMarried ? "Yes" : "No"}</em>
				</p>
				<p>
					COUNTRY OF ORIGIN: <em>{props.country}</em>
				</p>
				<p>
					BIO: <em>{bio ? bio : "No Bio Available"}</em>
				</p>
			</div>
			<textarea
				name='bio'
				id='bio'
				placeholder='Update Bio...'
				onChange={updateBio}
				className={`bg-gray-400 text-black h-32 p-2 rounded-md me-16 
					${isShowingInfo ? "" : "blur-xs"}`}
			></textarea>
		</div>
	);
};

export default User;
