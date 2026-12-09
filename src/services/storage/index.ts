/**
 * Titik tunggal pemilihan lapisan penyimpanan.
 * Bawaan: LocalRepository (localStorage di browser).
 * Untuk backend sungguhan, buat kelas baru yang mengimplementasikan
 * ProgressRepository (lihat docs/BACKEND.md) lalu ganti baris di bawah.
 */
import { LocalRepository } from './localRepository';
import type { ProgressRepository } from './types';

export const repository: ProgressRepository = new LocalRepository();
