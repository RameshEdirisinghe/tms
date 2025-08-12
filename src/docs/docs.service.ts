import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Docs, DocsDocument } from './schemas/docs.schema';
import { CreateDocsDto } from './dto/create-docs.dto';
import { UpdateDocsDto } from './dto/update-docs.dto';

@Injectable()
export class DocsService {
  constructor(@InjectModel(Docs.name) private docsModel: Model<DocsDocument>) {}

  async create(createDocsDto: CreateDocsDto): Promise<Docs> {
    const doc = new this.docsModel(createDocsDto);
    return doc.save();
  }

  async findAll(): Promise<Docs[]> {
    return this.docsModel
      .find()
      .populate('uploadedBy')
      .populate('sendTo')
      .exec();
  }

  async findOne(id: string): Promise<Docs> {
    const doc = await this.docsModel
      .findById(id)
      .populate('uploadedBy')
      .populate('sendTo');
    if (!doc) throw new NotFoundException('Document not found');
    return doc;
  }

  async findReceiveId(id: string): Promise<Docs[]> {
    const docs = await this.docsModel
      .find({ $or: [{ sendTo: id }, { sendTo: null }], status: 'Active' })
      .populate('uploadedBy')
      .populate('sendTo')
      .exec();
    if (!docs || docs.length === 0) throw new NotFoundException('No active documents found for this receiver');
    return docs;
  }

  async update(id: string, updateDocsDto: UpdateDocsDto): Promise<Docs> {
    const updated = await this.docsModel
      .findByIdAndUpdate(
        id,
        { ...updateDocsDto, updatedAt: new Date() },
        { new: true }
      )
      .populate('uploadedBy')
      .populate('sendTo');
    if (!updated) throw new NotFoundException('Document not found');
    return updated;
  }

  async remove(id: string): Promise<void> {
    const result = await this.docsModel.deleteOne({ _id: id });
    if (result.deletedCount === 0) throw new NotFoundException('Document not found');
  }
}