/** Re-export phạm vi lỗi modal từ vue-ui — ScreenDialog dùng error-scope="modal" */
export {
    beginModalErrors as beginScreenModalErrors,
    endModalErrors as endScreenModalErrors,
    isModalErrorsActive as isScreenModalErrorsActive,
    modalErrorsActive as screenModalErrorsActive,
    parentErrorsOccurs,
} from '../../../vue-ui/src/vue/errors/modal-error-scope';
