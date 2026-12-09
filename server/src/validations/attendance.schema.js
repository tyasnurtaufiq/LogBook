const { z } = require('zod');

const checkInSchema = z.object({
  body: z.object({
    lat: z.number().optional().nullable(),
    lng: z.number().optional().nullable(),
    notes: z.string().max(500, 'Catatan maksimal 500 karakter').optional().nullable()
  })
});

const checkOutSchema = z.object({
  body: z.object({
    lat: z.number().optional().nullable(),
    lng: z.number().optional().nullable(),
    notes: z.string().max(500, 'Catatan maksimal 500 karakter').optional().nullable()
  })
});

const izinSchema = z.object({
  body: z.object({
    notes: z.string().max(500, 'Catatan maksimal 500 karakter').optional().nullable()
  })
});

const timeRegex = /^\d{2}:\d{2}(:\d{2})?$/;

const manualCreateSchema = z.object({
  body: z.object({
    work_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal harus YYYY-MM-DD'),
    status: z.enum(['HADIR', 'IZIN']).optional().default('HADIR'),
    check_in_time: z.string().regex(timeRegex, 'Format jam masuk harus HH:mm atau HH:mm:ss').optional().nullable().or(z.literal('')),
    check_out_time: z.string().regex(timeRegex, 'Format jam pulang harus HH:mm atau HH:mm:ss').optional().nullable().or(z.literal('')),
    notes: z.string().min(3, 'Keterangan/alasan wajib diisi minimal 3 karakter')
  }).superRefine((data, ctx) => {
    if (data.status !== 'IZIN' && !data.check_in_time) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['check_in_time'],
        message: 'Jam masuk wajib diisi jika status Hadir'
      });
    }
  })
});

const manualUpdateSchema = z.object({
  body: z.object({
    status: z.enum(['HADIR', 'IZIN']).optional().default('HADIR'),
    check_in_time: z.string().regex(timeRegex, 'Format jam masuk harus HH:mm atau HH:mm:ss').optional().nullable().or(z.literal('')),
    check_out_time: z.string().regex(timeRegex, 'Format jam pulang harus HH:mm atau HH:mm:ss').optional().nullable().or(z.literal('')),
    notes: z.string().min(3, 'Keterangan/alasan wajib diisi minimal 3 karakter')
  }).superRefine((data, ctx) => {
    if (data.status !== 'IZIN' && !data.check_in_time) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['check_in_time'],
        message: 'Jam masuk wajib diisi jika status Hadir'
      });
    }
  })
});

module.exports = {
  checkInSchema,
  checkOutSchema,
  izinSchema,
  manualCreateSchema,
  manualUpdateSchema
};
