import Image from 'next/image';
import React, { useState } from 'react';

/**
 *
 * @param root0
 * @param root0.t
 */
export default function ProofUpload({ t }) {
	const [files, setFiles] = useState([]);
	const [imagePreviews, setImagePreviews] = useState([]);
	const maxFiles = 8; // Maximum files allowed

	// function to show alert and set image preview
	const handleFileChange = (event) => {
		const selectedFiles = event.target.files;
		const selectedFilesArray = Array.from(selectedFiles);

		if (selectedFilesArray.length + files.length > maxFiles) {
			alert(`You can upload up to ${maxFiles} files only.`);
			return;
		}

		setFiles((prevFiles) => [...prevFiles, ...selectedFilesArray]);

		const previews = selectedFilesArray.map((file) => {
			return URL.createObjectURL(file);
		});
		setImagePreviews((prevPreviews) => [...prevPreviews, ...previews]);
	};

	// function to remove file and remove its preview
	const handleRemoveFile = (index) => {
		const newFiles = [...files];
		newFiles.splice(index, 1);
		setFiles(newFiles);

		const newPreviews = [...imagePreviews];
		newPreviews.splice(index, 1);
		setImagePreviews(newPreviews);
	};

	return (
		<div className="space-y-6 rounded-md bg-white p-6 shadow-md">
			<h2 className="text-start text-2xl font-bold">{t('proof.title')}</h2>
			<div className="flex flex-col gap-6">
				<div className="flex gap-4">
					{/*File label*/}
					<div className="flex w-1/3 flex-col">
						<label htmlFor="photo" className="text-lg">
							{t('proof.images')}
						</label>
					</div>

					{/*File input*/}
					<div className="flex-1">
						<input
							type="file"
							id="photo"
							name="photo"
							className="block w-full rounded-md border border-gray-300 bg-gray-50 p-3 text-gray-700 file:rounded-lg file:border file:bg-blue-100 file:px-4 file:py-2 file:text-blue-700 hover:file:bg-blue-200"
							accept="image/*"
							multiple
							onChange={handleFileChange}
						/>

						<div className="mt-4">
							{/*Display number of files uploaded*/}
							{files.length > 0 && (
								<div className="text-sm text-gray-700">
									<p>
										{files.length}/{maxFiles} files uploaded
									</p>
								</div>
							)}

							{/*Display image preview*/}
							<div className="mt-4 grid w-1/2 grid-cols-4 gap-2">
								{imagePreviews.map((preview, index) => (
									<div key={index} className="relative w-full">
										<Image
											src={preview}
											alt={`Preview ${index + 1}`}
											className="h-full w-full rounded-md"
											width={20}
											height={20}
										/>
										<button
											onClick={() => handleRemoveFile(index)}
											className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-md bg-red-500 p-2 text-lg text-white hover:bg-red-700">
											X
										</button>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
