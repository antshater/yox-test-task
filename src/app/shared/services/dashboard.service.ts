import {Injectable} from '@angular/core';
import {httpResource, HttpResourceRef} from '@angular/common/http';
import * as z from 'zod';
import {CandidatesSummary, CandidateSummaryPeriod} from '../interfaces/candidates-summary';
import {Requisition} from '../interfaces/requisition';
import {WorkPlaceResponse} from '../interfaces/work-place';

const candidatesSummarySchema = z.array(z.object({
  period: z.nativeEnum(CandidateSummaryPeriod),
  count: z.number(),
  previousPeriodPercentage: z.number(),
  new: z.optional(z.number())
}));

const requisitionsSchema = z.array(z.object({
  role: z.string(),
  active: z.boolean(),
  workPlace: z.object({
    place: z.string(),
    location: z.string(),
  }),
  candidates: z.object({
    active: z.number(),
    available: z.number(),
  })
}));

const workPlacesSchema = z.object({
  active: z.array(z.object({
    id: z.number(),
    lat: z.number(),
    lng: z.number(),
  })),
  totalCount: z.number(),
});

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  candidatesSummary(): HttpResourceRef<CandidatesSummary[] | undefined> {
    return httpResource(() => '/api/candidates-summary.json', {parse: candidatesSummarySchema.parse});
  }

  requisitions(): HttpResourceRef<Requisition[] | undefined> {
    return httpResource(() => '/api/requisitions.json', {parse: requisitionsSchema.parse})
  }

  workplaces(): HttpResourceRef<WorkPlaceResponse | undefined> {
    return httpResource(() => '/api/work-places.json', {parse: workPlacesSchema.parse})
  }
}
