import mongoose, { Document, Schema } from 'mongoose';

export interface IInquiry extends Document {
  inquiryId: string;
  name: string;
  organization: string;
  stakeholderType: string;
  district: string;
  email: string;
  phone: string;
  message?: string;
  source: string;
  status: 'new' | 'reviewed' | 'contacted';
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    inquiryId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    organization: { type: String, required: true, trim: true, maxlength: 160 },
    stakeholderType: { type: String, required: true, trim: true, maxlength: 100 },
    district: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    message: { type: String, default: '', trim: true, maxlength: 2000 },
    source: { type: String, default: 'homepage_modal', trim: true },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'contacted'],
      default: 'new',
      index: true,
    },
  },
  { timestamps: true }
);

const Inquiry =
  mongoose.models.Inquiry || mongoose.model<IInquiry>('Inquiry', InquirySchema);

export default Inquiry;

