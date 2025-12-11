import { useSelector, useDispatch } from 'react-redux';

import {
	personalInfoEditSlice,
	setPersonalInfoEdit,
	clearPersonalInfoEdit,
} from '@/app/_redux/slices/PersonalInfoEditSlice';

/**
 * Custom hook for handling editable fields.
 * @param {string} fieldType - The type of the field.
 * @returns {object} - Object containing the editable state and event handlers.
 */
export default function useEditableField(fieldType) {
	const dispatch = useDispatch();
	const editableState = useSelector((state) => state[personalInfoEditSlice.name]);

	const isEditable = editableState.editingOn === fieldType;
	const isDisabled = editableState.editingOn !== '' && editableState.editingOn !== fieldType;

	const handleEdit = () => dispatch(setPersonalInfoEdit(fieldType));
	const handleCancel = () => dispatch(clearPersonalInfoEdit());

	return { isEditable, isDisabled, handleEdit, handleCancel };
}
