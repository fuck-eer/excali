"use client";

import React, { useState } from "react";
import { PlaceholdersAndVanishInput } from "./ui/placeholders-and-vanish-input";
import {
	createNewPage,
	saveToMongo,
} from "@/features/SaveToMongo/actions/queries";
import { toast } from "sonner";
import { redirect } from "next/navigation";

const CreateSession = () => {
	const [value, setValue] = useState("");

	const placeholders = [
		"NoteToSelf;BelieveInYourself",
		"BiggestDrawingEver;CreateAMasterpiece",
		"EnjoyTheLittleThings;LifeIsBeautiful",
		"CanvasForThoughts;ExpressYourself",
		"AlternateReality;DrawYourWorld",
	];

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setValue(e.target.value);
	};
	const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const [pageId, passcode] = value.trim().split(";");
		const insertedPage = await createNewPage(pageId, passcode || "");
		if (!insertedPage?.success) {
			toast.error("Failed to create new page", {
				duration: 5000,
			});
			return;
		}

		toast.success("New Page created successfully!");
		if (passcode) {
			localStorage.setItem(pageId, passcode);
		}
		setTimeout(() => {
			redirect(`/${pageId}`);
		}, 3000);
	};

	return (
		<PlaceholdersAndVanishInput
			placeholders={placeholders}
			onChange={handleChange}
			onSubmit={onSubmit}
			className='mt-4'
		/>
	);
};

export default CreateSession;
