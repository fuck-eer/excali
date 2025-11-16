"use client";

import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { getDrawingFromMongo } from "@/features/SaveToMongo/actions/queries";
import { toast } from "sonner";
import Modal from "@/components/Modal";
import { Input } from "@/components/ui/input";

// Since client components get prerenderd on server as well hence importing
// the excalidraw stuff dynamically with ssr false

const ExcalidrawWrapper = dynamic(
	async () => (await import("../../components/ExcalidrawWrapper")).default,
	{
		ssr: false,
	}
);

export default function Page() {
	const { pageId } = useParams();
	const [showModal, setShowModal] = useState(false);
	const [passcode, setPasscode] = useState("");

	const fetchAndSyncDrawing = async () => {
		const drawing = await getDrawingFromMongo(pageId as string, passcode || "");
		if (!drawing) {
			setShowModal(true);
			toast.error("persisted passcode does not match for this page.");
			return;
		} else {
			localStorage.setItem(
				"excalidrawAppState",
				JSON.stringify(drawing[0]?.appState || {})
			);
			localStorage.setItem(
				"excalidrawElementState",
				JSON.stringify(drawing[0]?.elementsState || [])
			);
			localStorage.setItem(pageId as string, passcode);
			setShowModal(false);
			toast.success("Drawings loaded successfully.");
		}
	};

	useEffect(() => {
		if (!pageId) {
			console.error("No pageId provided in the URL.");
		}
		const passcode = localStorage.getItem(pageId as string);
		const fetchDrawing = async () => {
			const drawing = await getDrawingFromMongo(
				pageId as string,
				passcode || undefined
			);
			if (!drawing) {
				setShowModal(true);
				toast.error("persisted passcode does not match for this page.");
				return;
			}
			localStorage.setItem(
				"excalidrawAppState",
				JSON.stringify(drawing[0]?.appState || {})
			);
			localStorage.setItem(
				"excalidrawElementState",
				JSON.stringify(drawing[0]?.elementsState || [])
			);
		};
		fetchDrawing();
	}, [pageId]);

	return (
		<>
			<Modal
				withoutTrigger
				title='Passcode Required'
				description='Please enter the passcode to access this drawing.'
				open={showModal}
				onCancel={() => setShowModal(true)}
				onSubmit={fetchAndSyncDrawing}
			>
				<Input
					placeholder='Enter Passcode'
					className='mt-4'
					onChange={(e) => {
						setPasscode(e.target.value);
					}}
				/>
			</Modal>
			<ExcalidrawWrapper pageId={pageId} />
		</>
	);
}
