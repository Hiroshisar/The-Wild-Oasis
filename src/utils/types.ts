import { ChangeEvent } from 'react'

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export type CabinType = {
    created_at: string
    description: string
    discount: number
    id: number
    image: string
    maxCapacity: number
    name: string
    regularPrice: number
}

export type GuestType = Omit<
    Tables<'guests'>,
    'fullName' | 'email' | 'nationalID' | 'countryFlag'
> & {
    fullName: string
    email: string
    nationalID: string
    countryFlag: string | null
    country?: string | null
}

type SortDirection = 'asc' | 'desc'

export type SortByType = {
    field: keyof BookingType
    direction: SortDirection
}

export type BookingFilterType = {
    field: keyof BookingType
    value: string
    method: 'eq' | 'gte' | 'lte'
}

export type SortType = {
    options: { value: string; label: string }[]
}

export type FilterType = {
    filterField: string
    options: { value: string; label: string }[]
}

export type SelectType = {
    activeValue: string
    onChange: (e: ChangeEvent<HTMLSelectElement>) => void
} & SortType

export type SettingsType = {
    breakfastPrice: number | null
    created_at: string
    id: number
    maxBookingLength: number | null
    maxGuestsPerBooking: number | null
    minBookingLength: number | null
}

export type BreakfastType = {
    hasBreakfast: boolean
    extrasPrice: number
    totalPrice: number
}

export type BookingStatus = 'unconfirmed' | 'checked-in' | 'checked-out'

export type BookingType = {
    cabinId: number | null
    cabinPrice: number | null
    created_at: string
    endDate: string
    extrasPrice: number | null
    guestId: number | null
    hasBreakfast: boolean | null
    id: number
    isPaid: boolean | null
    numGuests: number
    numNights: number
    observations: string | null
    startDate: string
    totalPrice: number
    status: BookingStatus
    cabins: CabinType
    guests: GuestType
}

export type SignUpDataType = {
    fullName: string
    email: string
    password: string
}

export type UpdateUserType = {
    fullName?: string
    password?: string
    avatar?: File
}

export type FilteredBookingType = {
    created_at: string
    totalPrice: number | null
    extrasPrice: number | null
}

export type FilteredStaysType = Tables<'bookings'> & {
    guests: Pick<Tables<'guests'>, 'fullName'> | null
}

export type CredentialType = { email: string; password: string }

export type SignupFormValues = {
    fullName: string
    email: string
    password: string
    passwordConfirm: string
}

export type UserType = {
    id: string
    aud: string
    role: string
    email: string
    email_confirmed_at: string
    phone: string
    last_sign_in_at: string
    app_metadata: AppMetadataType
    user_metadata: Record<string, unknown>
    identities: IdentityType[]
    created_at: string
    updated_at: string
}

export type AppMetadataType = {
    provider: string
    providers: string[]
}

export type IdentityType = {
    identity_id: string
    id: string
    user_id: string
    identity_data: IdentityDataType
    provider: string
    last_sign_in_at: string
    created_at: string
    updated_at: string
    email: string
}

export type IdentityDataType = {
    email: string
    email_verified: boolean
    phone_verified: boolean
    sub: string
}
export type BookingWithRelations = Omit<
    Tables<'bookings'>,
    | 'startDate'
    | 'endDate'
    | 'numNights'
    | 'numGuests'
    | 'totalPrice'
    | 'cabinPrice'
    | 'extrasPrice'
    | 'hasBreakfast'
    | 'isPaid'
    | 'status'
> & {
    startDate: string
    endDate: string
    numNights: number
    numGuests: number
    totalPrice: number
    cabinPrice: number
    extrasPrice: number
    hasBreakfast: boolean
    isPaid: boolean
    status: BookingStatus
    guests: GuestType
    cabins: Omit<Tables<'cabins'>, 'id'> & { name: string }
}

export type Database = {
    // Allows to automatically instantiate createClient with right options
    // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
    __InternalSupabase: {
        PostgrestVersion: '14.1'
    }
    graphql_public: {
        Tables: {
            [_ in never]: never
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            graphql: {
                Args: {
                    extensions?: Json
                    operationName?: string
                    query?: string
                    variables?: Json
                }
                Returns: Json
            }
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
    public: {
        Tables: {
            bookings: {
                Row: {
                    cabinId: number | null
                    cabinPrice: number | null
                    created_at: string
                    endDate: string | null
                    extrasPrice: number | null
                    guestId: number | null
                    hasBreakfast: boolean | null
                    id: number
                    isPaid: boolean | null
                    numGuests: number | null
                    numNights: number | null
                    observations: string | null
                    startDate: string | null
                    status: string | null
                    totalPrice: number | null
                }
                Insert: {
                    cabinId?: number | null
                    cabinPrice?: number | null
                    created_at?: string
                    endDate?: string | null
                    extrasPrice?: number | null
                    guestId?: number | null
                    hasBreakfast?: boolean | null
                    id?: number
                    isPaid?: boolean | null
                    numGuests?: number | null
                    numNights?: number | null
                    observations?: string | null
                    startDate?: string | null
                    status?: string | null
                    totalPrice?: number | null
                }
                Update: {
                    cabinId?: number | null
                    cabinPrice?: number | null
                    created_at?: string
                    endDate?: string | null
                    extrasPrice?: number | null
                    guestId?: number | null
                    hasBreakfast?: boolean | null
                    id?: number
                    isPaid?: boolean | null
                    numGuests?: number | null
                    numNights?: number | null
                    observations?: string | null
                    startDate?: string | null
                    status?: string | null
                    totalPrice?: number | null
                }
                Relationships: [
                    {
                        foreignKeyName: 'bookings_cabinId_fkey'
                        columns: ['cabinId']
                        isOneToOne: false
                        referencedRelation: 'cabins'
                        referencedColumns: ['id']
                    },
                    {
                        foreignKeyName: 'bookings_guestId_fkey'
                        columns: ['guestId']
                        isOneToOne: false
                        referencedRelation: 'guests'
                        referencedColumns: ['id']
                    },
                ]
            }
            cabins: {
                Row: {
                    created_at: string
                    description: string | null
                    discount: number | null
                    id: number
                    image: string | null
                    maxCapacity: number | null
                    name: string | null
                    regularPrice: number | null
                }
                Insert: {
                    created_at?: string
                    description?: string | null
                    discount?: number | null
                    id?: number
                    image?: string | null
                    maxCapacity?: number | null
                    name?: string | null
                    regularPrice?: number | null
                }
                Update: {
                    created_at?: string
                    description?: string | null
                    discount?: number | null
                    id?: number
                    image?: string | null
                    maxCapacity?: number | null
                    name?: string | null
                    regularPrice?: number | null
                }
                Relationships: []
            }
            guests: {
                Row: {
                    countryFlag: string | null
                    created_at: string
                    email: string | null
                    fullName: string | null
                    id: number
                    nationalID: string | null
                    nationality: string | null
                }
                Insert: {
                    countryFlag?: string | null
                    created_at?: string
                    email?: string | null
                    fullName?: string | null
                    id?: number
                    nationalID?: string | null
                    nationality?: string | null
                }
                Update: {
                    countryFlag?: string | null
                    created_at?: string
                    email?: string | null
                    fullName?: string | null
                    id?: number
                    nationalID?: string | null
                    nationality?: string | null
                }
                Relationships: []
            }
            settings: {
                Row: {
                    breakfastPrice: number | null
                    created_at: string
                    id: number
                    maxBookingLength: number | null
                    maxGuestsPerBooking: number | null
                    minBookingLength: number | null
                }
                Insert: {
                    breakfastPrice?: number | null
                    created_at?: string
                    id?: number
                    maxBookingLength?: number | null
                    maxGuestsPerBooking?: number | null
                    minBookingLength?: number | null
                }
                Update: {
                    breakfastPrice?: number | null
                    created_at?: string
                    id?: number
                    maxBookingLength?: number | null
                    maxGuestsPerBooking?: number | null
                    minBookingLength?: number | null
                }
                Relationships: []
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
    DefaultSchemaTableNameOrOptions extends
        | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
        | { schema: keyof DatabaseWithoutInternals },
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals
    }
        ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
              DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
        : never = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
}
    ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
          DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
          Row: infer R
      }
        ? R
        : never
    : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
            DefaultSchema['Views'])
      ? (DefaultSchema['Tables'] &
            DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
            Row: infer R
        }
          ? R
          : never
      : never

export type TablesInsert<
    DefaultSchemaTableNameOrOptions extends
        | keyof DefaultSchema['Tables']
        | { schema: keyof DatabaseWithoutInternals },
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals
    }
        ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
        : never = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
}
    ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
          Insert: infer I
      }
        ? I
        : never
    : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
      ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
            Insert: infer I
        }
          ? I
          : never
      : never

export type TablesUpdate<
    DefaultSchemaTableNameOrOptions extends
        | keyof DefaultSchema['Tables']
        | { schema: keyof DatabaseWithoutInternals },
    TableName extends DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals
    }
        ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
        : never = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
}
    ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
          Update: infer U
      }
        ? U
        : never
    : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
      ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
            Update: infer U
        }
          ? U
          : never
      : never
