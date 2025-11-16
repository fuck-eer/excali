"use client";
import React from "react";
import { EncryptedText } from "./ui/encrypted-text";
import { Spotlight } from "./ui/spotlight-new";
import { TextHoverEffect } from "./ui/text-hover-effect";

const MainHeading = () => {
	return (
		<>
			<div className='h-38 flex items-center justify-center flex-col'>
				<TextHoverEffect text='ExcaliSave' automatic />
				<p className='text-center text-xs font-light text-muted-foreground -mt-8'>
					Just another Excalidraw clone tht allows you to save your drawings
					based upon your url segment.
				</p>
			</div>
		</>
	);
};

export default MainHeading;
