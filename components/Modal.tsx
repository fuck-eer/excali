import React from "react";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";

const Modal = ({
	withoutTrigger = false,
	title,
	open,
	description,
	children,
	onSubmit,
	onCancel,
}: {
	withoutTrigger?: boolean;
	title: string;
	description: string;
	children?: React.ReactNode;
	open: boolean;
	onCancel: () => void;
	onSubmit?: () => void;
}) => {
	return (
		<Dialog open={open} onOpenChange={onCancel}>
			{!withoutTrigger && (
				<DialogTrigger asChild>
					<Button variant='outline'>Open Dialog</Button>
				</DialogTrigger>
			)}
			<DialogContent className='sm:max-w-[425px]'>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				{children}
				<DialogFooter>
					<DialogClose asChild>
						<Button variant='outline'>Cancel</Button>
					</DialogClose>
					<Button type='submit' onClick={onSubmit}>
						fetch Drawings
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};

export default Modal;
