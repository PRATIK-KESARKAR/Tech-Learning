import React from "react";
import { Events } from "../../../configs/dbSchema";
import { db } from "../../../configs/dbConnect";

const authFormSchema = () =>
    z.object({
      eventName:  z.string().min(3),
      eventTimeFrom: z.string().min(3),
      eventTimeTo: z.string().min(3),
    });

const EventForm = () => {

    const [isLoading, setisLoading] = useState(false);

    const onSubmit = async(data) {
        const id = uuidv4(); // Generate a unique course ID
        setLoading(true);
  
    try {
      const { user } = useUser();
      const userEmail = user?.emailAddresses[0]?.emailAddress; // Extract user email
      const date = 
  
      if (!userEmail) {
        console.error("User email not found!");
        return;
      }
  
      // Insert data into the database
      await db.insert(Events).values({
        event_id: id,
        creator_email: userEmail,
        event_title:data.eventName,
        event_time_from:data.eventTimeFrom,
        event_time_to:data.eventTimeTo,

      });
  
      console.log("Data saved successfully to the database");
  
      router.replace("/create-course/" + id);
    } catch (error) {
      console.error("Error saving course to database:", error);
    } finally {
      setLoading(false);
    }
    }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="add-event-body">
          <FormField
            control={form.control}
            name="eventName"
            render={({ field }) => (
              <div className="add-event-input">
                <FormControl>
                  <Input
                    placeholder="Enter your event name"
                    className="event-name"
                    type="text"
                    {...field}
                  />
                </FormControl>
              </div>
            )}
          />

          <FormField
            control={form.control}
            name="eventTimeFrom"
            render={({ field }) => (
              <div className="add-event-input">
                <FormControl>
                  <Input
                    placeholder="Enter your event time from"
                    className="event-time-from"
                    type="text"
                    {...field}
                  />
                </FormControl>
              </div>
            )}
          />

          <FormField
            control={form.control}
            name="eventName"
            render={({ field }) => (
              <div className="add-event-input">
                <FormControl>
                  <Input
                    placeholder="Enter your event time to"
                    className="event-time-to"
                    type="text"
                    {...field}
                  />
                </FormControl>
              </div>
            )}
          />
        </div>
        <div class="add-event-footer">
          <button class="add-event-btn" type="submit">
            Add Event
          </button>
        </div>
      </form>
    </Form>
  );
};

export default EventForm;
