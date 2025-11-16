"use client";
import { saveToMongo } from "@/features/SaveToMongo/actions/queries";
import { Excalidraw } from "@excalidraw/excalidraw";

import "@excalidraw/excalidraw/index.css";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";

interface ExcalidrawWrapperProps {
	initialAppState?: unknown;
	pageId: string;
}

const ExcalidrawWrapper: React.FC<ExcalidrawWrapperProps> = ({ pageId }) => {
	const systemPrefTheme =
		window.matchMedia &&
		window.matchMedia("(prefers-color-scheme: dark)").matches
			? "dark"
			: "light";

	const [elementState, setElementState] = useState(() => {
		const savedState = localStorage.getItem("excalidrawElementState");
		if (savedState && savedState.length > 0) {
			return JSON.parse(savedState);
		}
		return [];
	});

	const [appState, setAppState] = useState(() => {
		const savedState = localStorage.getItem("excalidrawAppState");
		if (savedState && savedState.length > 0) {
			const loadedAppState = JSON.parse(savedState);
			if (
				loadedAppState.collaborators &&
				typeof loadedAppState.collaborators === "object" &&
				!Array.isArray(loadedAppState.collaborators)
			) {
				loadedAppState.collaborators = [];
			}
			return loadedAppState;
		}
		return {};
	});

	useEffect(() => {
		const timer = setTimeout(() => {
			if (
				(appState && appState.length > 0) ||
				(elementState && elementState.length > 0)
			) {
				localStorage.setItem("excalidrawAppState", JSON.stringify(appState));
				localStorage.setItem(
					"excalidrawElementState",
					JSON.stringify(elementState)
				);
			}
		}, 1000);
		return () => clearTimeout(timer);
	}, [appState, elementState]);

	const excalidrawChangeHandler = (elements: any, appState: any) => {
		setElementState(elements);
		setAppState(appState);
	};

	const persistDrawing = async () => {
		const passcode = localStorage.getItem(pageId);
		const result = await saveToMongo(
			pageId,
			elementState,
			appState,
			passcode || ""
		);
		if (!result.success) {
			toast.error("Failed to save drawing to database.");
			return;
		}
		toast.success("Drawing saved to database!", {
			description: `Drawing with pageId: ${pageId} has been saved.`,
		});
	};

	return (
		<div className='w-screen h-screen relative'>
			<Button
				variant={"default"}
				className='z-100 bg-muted absolute bottom-4 right-16'
				onClick={persistDrawing}
			>
				Save Drawing
			</Button>
			<Excalidraw
				initialData={{
					elements: elementState,
					appState: {
						...appState,
						theme: !appState?.theme ? systemPrefTheme : appState?.theme,
					},
				}}
				onChange={excalidrawChangeHandler}
			/>
		</div>
	);
};
export default ExcalidrawWrapper;
