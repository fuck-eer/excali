"use server";

import { ObjectId } from "mongodb";
import { getDatabase } from "../db/mongodb";

// Example: Get all documents from a collection
export async function getAllDocuments(collectionName: string) {
	try {
		const db = await getDatabase();
		const collection = db.collection(collectionName);
		const documents = await collection.find({}).toArray();

		// Convert MongoDB ObjectId to string for Next.js serialization
		return JSON.parse(JSON.stringify(documents));
	} catch (error) {
		console.error("Error fetching documents:", error);
		throw new Error("Failed to fetch documents");
	}
}

// Example: Get a single document by ID
export async function getDocumentById(collectionName: string, id: string) {
	try {
		const db = await getDatabase();
		const collection = db.collection(collectionName);

		const document = await collection.findOne({ _id: new ObjectId(id) });

		return JSON.parse(JSON.stringify(document));
	} catch (error) {
		console.error("Error fetching document:", error);
		throw new Error("Failed to fetch document");
	}
}

// Example: Insert a new document
export async function insertDocument(
	collectionName: string,
	data: Record<string, unknown>
) {
	try {
		const db = await getDatabase();
		const collection = db.collection(collectionName);

		const result = await collection.insertOne(data);

		return {
			success: true,
			insertedId: result.insertedId.toString(),
		};
	} catch (error) {
		console.error("Error inserting document:", error);
		throw new Error("Failed to insert document");
	}
}

// Example: Update a document
export async function updateDocument(
	collectionName: string,
	id: string,
	data: Record<string, unknown>
) {
	try {
		const db = await getDatabase();
		const collection = db.collection(collectionName);

		const result = await collection.updateOne(
			{ _id: new ObjectId(id) },
			{ $set: data }
		);

		return {
			success: true,
			modifiedCount: result.modifiedCount,
		};
	} catch (error) {
		console.error("Error updating document:", error);
		throw new Error("Failed to update document");
	}
}

// Example: Delete a document
export async function deleteDocument(collectionName: string, id: string) {
	try {
		const db = await getDatabase();
		const collection = db.collection(collectionName);

		const result = await collection.deleteOne({ _id: new ObjectId(id) });

		return {
			success: true,
			deletedCount: result.deletedCount,
		};
	} catch (error) {
		console.error("Error deleting document:", error);
		throw new Error("Failed to delete document");
	}
}

// Example: Query with filters
export async function queryDocuments(
	collectionName: string,
	filter: Record<string, unknown> = {},
	options: { limit?: number; skip?: number; sort?: Record<string, 1 | -1> } = {}
) {
	try {
		const db = await getDatabase();
		const collection = db.collection(collectionName);

		const documents = await collection
			.find(filter)
			.limit(options.limit || 10)
			.skip(options.skip || 0)
			.sort(options.sort || {})
			.toArray();

		return JSON.parse(JSON.stringify(documents));
	} catch (error) {
		console.error("Error querying documents:", error);
		throw new Error("Failed to query documents");
	}
}

export const createNewPage = async (pageId: string, passcode?: string) => {
	const existingDrawing = await getDrawingFromMongo(pageId);
	// console.log("Existing Drawing:", existingDrawing);
	if (existingDrawing && existingDrawing.length > 0) {
		throw new Error("Page with this ID already exists");
	}
	const drawing = await insertDocument("drawings", {
		pageId,
		elementsState: [],
		appState: {},
		passcode: passcode || "",
	});
	return drawing;
};

export const saveToMongo = async (
	pageId: string,
	elementsState: any,
	appState: any,
	passcode?: string
) => {
	if (!pageId) {
		return {
			success: false,
			message: "Invalid pageId",
		};
	}

	const existingDrawing = await getDrawingFromMongo(pageId, passcode || "");
	if (!existingDrawing || existingDrawing.length === 0) {
		const drawing = await insertDocument("drawings", {
			pageId,
			elementsState,
			appState,
		});
		return drawing;
	}

	const updatedDrawing = await updateDocument(
		"drawings",
		existingDrawing[0]._id,
		{
			elementsState,
			appState,
		}
	);
	return updatedDrawing;
};

export const getDrawingFromMongo = async (
	pageId: string,
	passcode?: string
) => {
	try {
		const drawings = await queryDocuments("drawings", { pageId });
		if (drawings[0]?.passcode) {
			if (drawings[0].passcode !== passcode) {
				return null;
			}
		}
		return drawings;
	} catch (error) {
		console.error("Error fetching drawing:", error);
		return null;
	}
};
