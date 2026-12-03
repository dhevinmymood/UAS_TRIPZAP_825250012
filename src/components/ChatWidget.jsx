import { useRef, useState } from "react";
import { Modal } from "bootstrap";

// Tombol chat (kiri bawah layar). Klik -> tampil modal Bootstrap berisi form pesan.
export default function ChatWidget() {
  const modalRef = useRef(null);
  const formRef = useRef(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Tutup modal lewat API Bootstrap, lalu kosongkan form
    Modal.getInstance(modalRef.current)?.hide();
    formRef.current.reset();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <>
      {/* Tombol chat */}
      <button
        type="button"
        className="chat-fab"
        data-bs-toggle="modal"
        data-bs-target="#chatModal"
        aria-label="Chat"
      >
        <i className="fa-solid fa-message" />
      </button>

      {/* Notifikasi setelah pesan dikirim */}
      {sent && (
        <div className="alert alert-success chat-sent shadow" role="alert">
          Pesan Anda berhasil dikirim. Terima kasih!
        </div>
      )}

      {/* Modal Bootstrap */}
      <div
        className="modal fade"
        id="chatModal"
        tabIndex="-1"
        aria-labelledby="chatModalLabel"
        aria-hidden="true"
        ref={modalRef}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title" id="chatModalLabel">
                  Silakan berikan pesan disini!
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" />
              </div>

              <div className="modal-body">
                <div className="mb-3">
                  <label htmlFor="chatNama" className="form-label">Nama</label>
                  <input type="text" className="form-control" id="chatNama" placeholder="Masukkan nama Anda..." required />
                </div>
                <div className="mb-3">
                  <label htmlFor="chatEmail" className="form-label">Email</label>
                  <input type="email" className="form-control" id="chatEmail" placeholder="Masukan email Anda..." required />
                </div>
                <div className="mb-3">
                  <label htmlFor="chatPesan" className="form-label">Isi Pesan</label>
                  <textarea className="form-control" id="chatPesan" rows="4" placeholder="Tuliskan pesan Anda di sini..." required />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                <button type="submit" className="btn btn-primary">Kirim pesan</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
