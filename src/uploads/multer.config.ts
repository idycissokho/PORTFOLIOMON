import { diskStorage } from 'multer';
import { extname } from 'path';
import { BadRequestException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

const imageFilter = (_req: any, file: Express.Multer.File, cb: any) => {
  if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
    return cb(new BadRequestException('Only image files are allowed'), false);
  }
  cb(null, true);
};

const pdfFilter = (_req: any, file: Express.Multer.File, cb: any) => {
  if (file.mimetype !== 'application/pdf') {
    return cb(new BadRequestException('Only PDF files are allowed'), false);
  }
  cb(null, true);
};

const storage = (folder: string) =>
  diskStorage({
    destination: `./uploads/${folder}`,
    filename: (_req, file, cb) => cb(null, `${uuidv4()}${extname(file.originalname)}`),
  });

export const avatarMulterOptions = {
  storage: storage('avatars'),
  fileFilter: imageFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
};

export const cvMulterOptions = {
  storage: storage('cvs'),
  fileFilter: pdfFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
};

export const projectImageMulterOptions = {
  storage: storage('projects'),
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
};
