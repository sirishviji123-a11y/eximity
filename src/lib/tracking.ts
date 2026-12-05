import { supabase, isSupabaseConfigured } from '@/lib/supabase';

/**
 * Carrier-API-ready interfaces for future live shipment tracking integration.
 * No fictional or sample tracking records are shipped in this module.
 */
export interface TrackingMilestone {
  timestamp: string;
  location: string;
  status: string;
  remarks?: string;
}

export interface ShipmentStatusResponse {
  referenceNumber: string;
  carrierCode?: string;
  currentStatus: string;
  origin?: string;
  destination?: string;
  lastUpdated?: string;
  milestones: TrackingMilestone[];
}

export interface CarrierTrackingProvider {
  readonly name: string;
  fetchStatus(referenceNumber: string): Promise<ShipmentStatusResponse | null>;
}

/**
 * Active carrier provider hook — set to null until an official carrier API
 * (e.g. ocean/air carrier or freight aggregator API) is connected.
 */
export const activeTrackingProvider: CarrierTrackingProvider | null = null;

export interface ShipmentEnquiryPayload {
  referenceNumber: string;
  shipmentMode: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  originDestination: string;
  notes: string;
}

export interface SubmissionResult {
  ok: boolean;
  persisted: boolean;
  errorMessage?: string;
}

export async function submitShipmentEnquiry(payload: ShipmentEnquiryPayload): Promise<SubmissionResult> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      persisted: false,
      errorMessage:
        'Online database submission is currently being configured. Please use the direct email or WhatsApp option below to send your shipment enquiry immediately.',
    };
  }

  const { error } = await supabase.from('shipment_enquiries').insert({
    reference_number: payload.referenceNumber.trim(),
    shipment_mode: payload.shipmentMode || null,
    full_name: payload.fullName.trim(),
    company_name: payload.companyName.trim() || null,
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    origin_destination: payload.originDestination.trim() || null,
    notes: payload.notes.trim() || null,
  });

  if (error) {
    // Graceful fallback to contact_messages if the new shipment_enquiries migration has not yet been applied
    const { error: fallbackError } = await supabase.from('contact_messages').insert({
      name: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim() || null,
      subject: `Shipment Status Enquiry — Ref: ${payload.referenceNumber.trim()}`,
      message: [
        `Reference / Booking / BL / AWB: ${payload.referenceNumber.trim()}`,
        payload.companyName.trim() ? `Company: ${payload.companyName.trim()}` : null,
        payload.shipmentMode ? `Mode: ${payload.shipmentMode}` : null,
        payload.originDestination.trim() ? `Route: ${payload.originDestination.trim()}` : null,
        payload.notes.trim() ? `Details: ${payload.notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n'),
    });

    if (fallbackError) {
      return {
        ok: false,
        persisted: false,
        errorMessage:
          'We could not submit your shipment enquiry right now. Please try again or reach our operations team directly by email, phone, or WhatsApp.',
      };
    }
  }

  return { ok: true, persisted: true };
}
