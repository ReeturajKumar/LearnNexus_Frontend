/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  useGetFaqsQuery,
  useCreateFaqMutation,
  useUpdateFaqMutation,
  useDeleteFaqMutation,
} from "@/redux/features/faq/faqApi";
import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, Modal } from "@mui/material";
import Loader from "../../Loader/Loader";
import { FiTrash2, FiPlus, FiEdit, FiSearch } from "react-icons/fi";
import toast from "react-hot-toast";

const EditFaq = () => {
  const { data, isLoading, refetch } = useGetFaqsQuery({});

  const [createFaq, { isLoading: isCreating }] = useCreateFaqMutation();
  const [updateFaqMutation, { isLoading: isUpdating }] = useUpdateFaqMutation();
  const [deleteFaqMutation, { isLoading: isDeleting }] = useDeleteFaqMutation();
  const isSaving = isCreating || isUpdating || isDeleting;

  const [openAddModal, setOpenAddModal] = useState(false);
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [editingFaqId, setEditingFaqId] = useState<any>(null);
  const [editQuestion, setEditQuestion] = useState("");
  const [editAnswer, setEditAnswer] = useState("");
  const [deleteFaqId, setDeleteFaqId] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const questions = data?.faqs || [];

  const handleFaqDelete = async () => {
    try {
      await deleteFaqMutation(deleteFaqId).unwrap();
      toast.success("FAQ deleted successfully");
      refetch();
      setDeleteFaqId(null);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to delete FAQ");
    }
  };

  const handleCreateFaq = async () => {
    const question = newQuestion.trim();
    const answer = newAnswer.trim();
    if (!question || !answer) {
      toast.error("Question and answer cannot be empty");
      return;
    }
    try {
      await createFaq({ question, answer }).unwrap();
      toast.success("FAQ created successfully");
      refetch();
      setOpenAddModal(false);
      setNewQuestion("");
      setNewAnswer("");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to create FAQ");
    }
  };

  const handleUpdateFaq = async () => {
    const question = editQuestion.trim();
    const answer = editAnswer.trim();
    if (!question || !answer) {
      toast.error("Question and answer cannot be empty");
      return;
    }
    try {
      await updateFaqMutation({ id: editingFaqId, question, answer }).unwrap();
      toast.success("FAQ updated successfully");
      refetch();
      setEditingFaqId(null);
      setEditQuestion("");
      setEditAnswer("");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update FAQ");
    }
  };

  const columns = [
    {
      field: "question",
      headerName: "Question",
      flex: 0.5,
      renderCell: (params: any) => (
        <span className="font-bold text-[#1c1b1b] text-xs truncate">{params.row.question}</span>
      ),
    },
    {
      field: "answer",
      headerName: "Answer",
      flex: 0.7,
      renderCell: (params: any) => (
        <span className="text-xs text-gray-600 font-medium truncate">{params.row.answer}</span>
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 0.25,
      sortable: false,
      renderCell: (params: any) => (
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              setEditingFaqId(params.row.id);
              setEditQuestion(params.row.question);
              setEditAnswer(params.row.answer);
            }}
            title="Edit FAQ"
            className="w-7 h-7 rounded-md bg-[#8f9785]/10 text-[#7a8271] hover:bg-[#8f9785]/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiEdit size={14} />
          </button>
          <button
            onClick={() => setDeleteFaqId(params.row.id)}
            title="Delete FAQ"
            className="w-7 h-7 rounded-md bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  const rows = questions
    .filter((item: any) =>
      searchTerm.trim() === ""
        ? true
        : item.question?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.answer?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .map((item: any) => ({
      id: item._id,
      question: item.question,
      answer: item.answer,
    }));

  return (
    <div className="w-full p-3 sm:p-5 text-[#1c1b1b]">
      {isLoading ? (
        <div className="py-20">
          <Loader />
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2.5 flex-wrap mb-3">
            <div className="relative w-full sm:w-72">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input
                type="text"
                placeholder="Search question or answer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
              />
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => setOpenAddModal(true)}
                className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-lg bg-[#8f9785] text-white hover:bg-[#7a8271] transition cursor-pointer"
              >
                <FiPlus size={14} /> Add FAQ
              </button>
            </div>
          </div>

          <Box
            height="calc(100vh - 200px)"
            minHeight="350px"
            width="100%"
            sx={{
              "& .MuiDataGrid-root": {
                border: "none",
                outline: "none",
                fontFamily: "inherit",
                borderRadius: "12px",
                backgroundColor: "#ffffff",
              },
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#f8f9fa",
                borderBottom: "1px solid #e5e7eb",
                color: "#1c1b1b",
                fontSize: "11px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                minHeight: "38px !important",
                maxHeight: "38px !important",
                lineHeight: "38px !important",
              },
              "& .MuiDataGrid-columnHeaderTitle": {
                fontWeight: "700",
                color: "#4b5563",
              },
              "& .MuiDataGrid-sortIcon": {
                color: "#8f9785",
              },
              "& .MuiDataGrid-row": {
                color: "#1c1b1b",
                borderBottom: "1px solid #f3f4f6 !important",
                transition: "background-color 0.15s ease",
                "&:hover": {
                  backgroundColor: "rgba(143, 151, 133, 0.04) !important",
                },
                "&.Mui-selected": {
                  backgroundColor: "transparent !important",
                },
              },
              "& .MuiDataGrid-cell": {
                borderBottom: "none",
                display: "flex",
                alignItems: "center",
                paddingY: "2px",
              },
              "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
                outline: "none !important",
              },
              "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within": {
                outline: "none !important",
              },
              "& .MuiDataGrid-virtualScroller": {
                backgroundColor: "#ffffff",
              },
              "& .MuiDataGrid-footerContainer": {
                color: "#4b5563",
                borderTop: "1px solid #e5e7eb",
                backgroundColor: "#f9fafb",
                minHeight: "44px !important",
              },
              "& .MuiTablePagination-root": {
                color: "#4b5563",
                fontSize: "11px",
              },
              "& .MuiTablePagination-selectIcon": {
                color: "#8f9785",
              },
            }}
          >
            <DataGrid
              checkboxSelection={false}
              disableRowSelectionOnClick
              disableColumnMenu
              hideFooterSelectedRowCount
              rows={rows}
              columns={columns}
              rowHeight={44}
              columnHeaderHeight={38}
            />
          </Box>
        </>
      )}

      {openAddModal && (
        <Modal
          open={openAddModal}
          onClose={() => setOpenAddModal(false)}
          aria-labelledby="add-faq-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 outline-none border border-gray-100 font-sans space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#8f9785]/10 text-[#7a8271] flex items-center justify-center mx-auto">
              <FiPlus size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-[#1c1b1b]">Add New FAQ</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Add a question and its answer. It will be visible on the FAQ page right away.
              </p>
            </div>
            <input
              autoFocus
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="Question"
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
            />
            <textarea
              value={newAnswer}
              onChange={(e) => setNewAnswer(e.target.value)}
              placeholder="Answer"
              rows={3}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition resize-none"
            />
            <div className="flex items-center gap-3 pt-2">
              <button
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => {
                  setOpenAddModal(false);
                  setNewQuestion("");
                  setNewAnswer("");
                }}
              >
                Cancel
              </button>
              <button
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition ${
                  isSaving ? "bg-gray-300 cursor-not-allowed" : "bg-[#8f9785] hover:bg-[#7a8271] cursor-pointer"
                }`}
                onClick={handleCreateFaq}
                disabled={isSaving}
              >
                Create FAQ
              </button>
            </div>
          </Box>
        </Modal>
      )}

      {editingFaqId && (
        <Modal
          open={!!editingFaqId}
          onClose={() => setEditingFaqId(null)}
          aria-labelledby="edit-faq-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 outline-none border border-gray-100 font-sans space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#8f9785]/10 text-[#7a8271] flex items-center justify-center mx-auto">
              <FiEdit size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-[#1c1b1b]">Edit FAQ</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Update the question and answer below.
              </p>
            </div>
            <input
              autoFocus
              value={editQuestion}
              onChange={(e) => setEditQuestion(e.target.value)}
              placeholder="Question"
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition"
            />
            <textarea
              value={editAnswer}
              onChange={(e) => setEditAnswer(e.target.value)}
              placeholder="Answer"
              rows={3}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400 focus:bg-white focus:border-[#8f9785] focus:outline-none transition resize-none"
            />
            <div className="flex items-center gap-3 pt-2">
              <button
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => setEditingFaqId(null)}
              >
                Cancel
              </button>
              <button
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition ${
                  isSaving ? "bg-gray-300 cursor-not-allowed" : "bg-[#8f9785] hover:bg-[#7a8271] cursor-pointer"
                }`}
                onClick={handleUpdateFaq}
                disabled={isSaving}
              >
                Save Changes
              </button>
            </div>
          </Box>
        </Modal>
      )}

      {deleteFaqId && (
        <Modal
          open={!!deleteFaqId}
          onClose={() => setDeleteFaqId(null)}
          aria-labelledby="delete-faq-modal"
        >
          <Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[92%] max-w-[420px] bg-white rounded-3xl shadow-2xl p-6 outline-none border border-gray-100 font-sans space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <FiTrash2 size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-extrabold text-[#1c1b1b]">Delete This FAQ?</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Are you sure you want to delete this FAQ? This action is permanent.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => setDeleteFaqId(null)}
              >
                Cancel
              </button>
              <button
                className={`flex-1 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition ${
                  isSaving ? "bg-gray-300 cursor-not-allowed" : "bg-rose-600 hover:bg-rose-700 cursor-pointer"
                }`}
                onClick={handleFaqDelete}
                disabled={isSaving}
              >
                Delete FAQ
              </button>
            </div>
          </Box>
        </Modal>
      )}
    </div>
  );
};

export default EditFaq;
